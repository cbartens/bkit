Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

5 of 5 plan groups (Group 1: Tasks 1-5; Group 2: Tasks 6-10; Group 3: Tasks 11-12; Group 4: Tasks 13-17; Group 5: Tasks 18-20).

## Integration Gaps

1 integration gap:

- The decisions corrector's own ledger rows are attributed to the owner. Task 5 (group 1) derives `decided.by` from the invocation: `agent` only when the invocation names a subagent. Task 17 (group 4) makes every decision append carry `--invocation`. The corrector that Task 11 (group 3) updated issues its standalone invocation without `--agent` (`.bkit/core/prompts/bkit-utility-update-decisions.md:76`), so each correction it appends is stamped `decided.by: owner`. Task 11's own rule then leaves that row alone for good, and `Decision order` step 1 sends any later departure from it to the human. Confirmed by a dogfood run of the built CLI; details in the gap log.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: CONCERNS, 2 gaps `Fixable: true` (INTEGRATION: debug-remediate `--goal` wording; TASK 12: `docs/testing.md` row). Fixed by `build-plan-gaps-remediate-holistic-1-1-log.md` (commit `4fe8e5c6d`).
- `build-plan-verify-holistic-1-2.md`: PASS, Tasks 1-12, covering groups 1-3 only.
- After that, challenge round 1 added groups 4 and 5. Group attempts: `build-plan-verify-4-1.md` CONCERNS (3 fixable gaps, fixed by `build-plan-gaps-remediate-4-1-log.md`), `build-plan-verify-4-2.md` PASS (Tasks 13-17), `build-plan-verify-5-1.md` PASS (Tasks 18-20).

## Notes

- Judged with partial diff coverage: `tmp/bkit-diff-1180-rules-one-decision.md` shows the 20 largest of 338 files (15184 diff lines since `98b0e2648`). The changes since holistic attempt 2 (`210fc6f2f..HEAD`, 69 files outside `docs/plans`) were read with `git diff`, with the five engine source files read in full. Cross-group contracts were checked against the current sources.
- Checks run here, with load field 2 at 3.16:
  - 14 test files, 1666 of 1666 tests passed: `instructions-sources`, `instructions`, `instructions-coverage`, `decisions`, `summary`, `telemetry`, `ledgers`, `counters`, `question-option-format`, `counter-prose-audit`, `ship-invariants`, `agent-wording`, `ship-verdict.integration` and `workflow-shape`. This covers every `DONE WHEN` / `TEST FIRST` test of Tasks 1-20 and the Task 4 / Task 12 integration test after the group 4 engine changes.
  - `pnpm bkit:text:ceiling check` printed "ok — prompts 83527, workflows 56870".
  - The no-write `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` printed 0 bytes and exited 0.
  - `pnpm tsx .bkit/core/engine/cli.ts check` reported "0 write(s) would occur" and exited 0.
  - `dist/` matches the sources: the last `dist/` commit and the last non-test engine source commit are the same commit (`e99e90001`).
  - Not run: `pnpm build`, the scratch install/upgrade and the full `bkit:gate:static-unit-integration` (affected files only). The holistic gate covers the full suite.
- Cross-group checks that hold:
  - Task 13 vs Tasks 4 and 6: `foldDecision` in `open-decision.ts` skips the automatic `Stop — recommended; applied without asking` row only in a live session. The summary still lists it, because `## Decisions Taken Without You` reads the raw `decision-answer` rows. `.bkit/core/.bkit/workflows.md:1010,1046` and plan Edge Case line 80 describe the same resume.
  - Task 15 and Task 13's `continuedByOwner` both bound the run at the last `workflow-started` row for their workflow.
  - Task 17 vs every decision-ledger writer in Tasks 5, 8, 10 and 11: build Decision Pause accept (`bkit-build.md:285`), design and plan close (`bkit-design.md:628-630`, `bkit-plan.md:531-535`), `bkit-plan-generate` (invocation from `bkit-plan.md:274`), `bkit-plan-update` step 13, `bkit-debug-failure-remediate` step 11 (`bkit-debug.md:641`, `bkit-build.md:1269`) and the corrector all pass `--invocation`. The ship confirm goes through the engine-internal `decidedBy: "owner"` path. The only engine callers that append to the decisions ledger are `decisions apply --confirm` and the `ledgers append` CLI.
  - Task 5's summary lists only `decided.by: agent` revisions its own receipts link, so the orchestrator receipts that Task 17's `--invocation` calls now write do not reach the agent list.
- Observations, not gaps:
  - `.bkit/core/.bkit/workflows.md:316` calls a `decision-ledger-append` row a revision "its subagent appended"; orchestrator appends with `--invocation` write one too, and the summary filters them out by `decided.by`.
  - `docs/data-schema.md:42` "refuses a decision row without `--invocation` and a supplied `by`" can still be read as one combined condition (noted in `build-plan-verify-4-1.md` and `-4-2.md`).
  - `docs/architecture.md:105` says the engine fills `decided.by` "from the writer kind"; it comes from the invocation's writer, which is the same thing after Task 17.
- No test-first audit report was supplied for the holistic scope.
- Decision records: `build-decision-1-1.md` (owner answer B, not assumed) covers the group 1 prompts ceiling raise. `build-decision-1-2.md` and `-1-3.md` (owner answers through the pause) cover the group 2 route fixes. `build-decision-1-4.md` (owner answer Q1 = B, design 1) sets Task 13's direction. None of them accepts the gap logged here. The group 4 ceiling raise (commit `047d2ee94`, prompts 83518 to 83527, workflows 56688 to 56870) is recorded only in its commit message as "Owner raise"; no decision file records it.
- Mandatory tasks: every Derived Test Matrix row (plan lines 94-132) maps to a test named in its task's `DONE WHEN` or `TEST FIRST`, and those tests pass. Every Documentation Updates row is done.
- Each task's `DONE WHEN` holds, so Tasks 1-20 are on the `Tasks` line. The integration gap needs a one-line prompt fix (`bkit-utility-update-decisions.md:76`) plus a test assertion. Its invocation line predates this feature; Tasks 5 and 17 are what make it attribute rows to the owner.

## Identified Gaps Log

Gap count: 1
INTEGRATION: the decisions corrector's own rows are stamped `decided.by: owner`, across Task 5 (group 1, engine attribution: `agent` for a subagent writer, `owner` for an orchestrator step, `docs/data-schema.md:42`), Task 11 (group 3, corrector) and Task 17 (group 4, every decision append needs `--invocation`). `.bkit/core/prompts/bkit-utility-update-decisions.md:76` (step 7) issues `bkit status invocation --standalone=utility --name=bkit-utility-update-decisions` with no `--agent`, so the invocation's `agent` is null, `withInvocationBy` writes no `by.subagent`, and `decidedByWriter` (`.bkit/core/engine/ledgers/telemetry.ts:802-804`) returns `owner`. Dogfood with the built `dist/cli.js` in a scratch git repo: that invocation plus `ledgers append --ledger=decisions` wrote `"by":{"workflow":"utility","step":"utility:bkit-utility-update-decisions"}` and `"decided":{"by":"owner"}`; the same invocation with `--agent=bkit-utility-update-decisions` wrote `"subagent":"bkit-utility-update-decisions"` and `"decided":{"by":"agent"}`. Effect: every status, summary or locator correction the subagent writes turns the row's latest revision into an owner decision, which the corrector then never touches again and which `Decision order` step 1 sends to the human, against `.bkit/core/.bkit/jsonl.md:100` (the corrector is a subagent writer) and Success Criterion 4 (rows record who decided). Fix: add `--agent=bkit-utility-update-decisions` to that invocation line (keep the shared wording and the prompts ceiling 83527 in step), and add a check that names the agent on that line in the existing `.bkit/core/engine/audits/repo/agent-wording.test.ts` corrector case — Fixable: true
