Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

8 of 8 plan groups (Group 1: Tasks 1-5; Group 2: Tasks 6-10; Group 3: Tasks 11-12; Group 4: Tasks 13-17; Group 5: Tasks 18-20; Group 6: Task 21; Group 7: Tasks 22-25; Group 8: Tasks 26-27).

## Integration Gaps

0 separate integration gaps. Group 8 is the only source change since holistic attempt 2-1 (`git diff --stat 7de3247e0..HEAD`: `bkit-plan.md`, its instruction entries, render snapshot and host mirrors, `telemetry-workflow-writers.test.ts`, and Task 27's removed planned test in `ledgers.test.ts`). Cross-group checks:

- Task 26 vs Task 17 (append refuses a decision row without `--invocation`): every workflow dispatch of `@bkit-plan-generate`, `@bkit-plan-update` and `@bkit-debug-failure-remediate` now passes an Invocation id. `UPDATE_INVOCATION` is held in the same step before each rerun (`bkit-plan.md:411` for `:427`, `:539` for `:552`), and `INVOCATION` (`:271`) was already reused by the existing fix rerun at `:290`. The other decision-appending prompts are covered: `bkit-debug-failure-diagnose.md` only queries decisions, and `bkit-utility-update-decisions.md` mints its own standalone invocation with `--agent` (Task 25).
- Task 27 vs Task 24 and Task 11: the engine refusal at `ledgers.ts:2002` stays limited to an explicit `decided.by` `owner`, and `bkit-utility-update-decisions.md:67` names legacy accepted-by-owner rows as owner rows it never corrects. This matches plan line 292.
- Shared state: the workflows word meter, which every group shares, is now 9 words over its recorded ceiling because of Task 26. This is logged once, as the Task 12 gap below, because Task 12's DONE WHEN names that check.

## Previously Attempted

- Build run 1: `build-plan-verify-holistic-1-1.md` to `-1-5.md`; remediations `build-plan-gaps-remediate-holistic-1-1-log.md` and `-1-3-log.md`.
- Build run 2: `build-plan-verify-holistic-2-1.md` (CONCERNS, 2 Derived Test Matrix gaps for Tasks 24 and 25), fixed by `build-plan-gaps-remediate-holistic-2-1-log.md` (commit `7178348ab`). Then challenge round 1 of run 2 added group 8, verified by `build-plan-verify-8-1.md` (PASS). This is holistic attempt 2 of run 2.

## Notes

- Partial diff coverage: `tmp/bkit-diff-1180-rules-one-decision.md` shows the 20 largest of 341 files. Groups 1-7 had no source change since attempt 2-1, so their checks were re-run, not re-read. Group 8's full diff was read with `git diff 7de3247e0..HEAD`.
- Checks run here, at load average about 22:
  - `pnpm bkit:test:file` on 17 files: the 15 from attempt 2-1 plus `telemetry-workflow-writers.test.ts` and `render/trackers.test.ts` (the `bkit-plan.none.txt` snapshot). Result: 1914 of 1914 passed, exit 0. These cover every `DONE WHEN` / `TEST FIRST` test of Tasks 1-26.
  - Derived Test Matrix rows 121-140 each name a test that exists exactly once in its named file. Rows 137 and 139 (the attempt 2-1 gaps) are fixed. Row 140 covers Task 26.
  - The no-write `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`: 0 bytes of output, exit 0.
  - `pnpm tsx .bkit/core/engine/cli.ts check`: "0 write(s) would occur", exit 0. `dist/` has no uncommitted change.
  - `pnpm bkit:text:ceiling check`: FAIL, exit 1. Workflows is at 56879 words against a ceiling of 56870; prompts passes. See the Task 12 gap.
  - Not run: `pnpm build`, the fresh scratch install/upgrade and the full `bkit:gate:static-unit-integration`. These are outside this verify mandate. No group gate or holistic gate has run since group 8 landed. `bkit:gate:changed` runs `agent-text-ceiling.test.ts` when a workflow changes, so the next holistic gate would also fail on this overrun.
- Task 12 stays off the `Tasks` line only because of the ceiling overrun. Its other DONE WHEN parts hold.
- Task 27: the DONE WHEN is "No engine change", with an owner `TEST EXCEPTION` (owner commit `be92b997f`). The owner's choice is in `docs/decisions.jsonl` key `1180-rules-one-decision-task-27-legacy-owner-rows-accepted` (`status` ACTIVE, rationale "accepted by owner: ..."). That row has no `decided` block, so it reads as a legacy owner row and the corrector instructions protect it.
- Decision records: `build-decision-2-1.md` reports both items `Accept (assumed)` by `headless` (assumed, not the owner's acceptance). It is not needed: both gaps were actually fixed in the plan (rows 137 and 139). `build-decision-1-1.md` to `-1-4.md` cover earlier groups and do not accept the gap logged here.
- No test-first audit report was supplied for the holistic scope. Group 8's audit (`build-tests-green-8-1.md`: Enforced true, 0 gaps) was judged in `build-plan-verify-8-1.md`.
- Carried over, not a gap: the group 7 prompts ceiling raise (commit `cda9d05f0`) has no decision file. `build-handover.md` asks the owner to confirm it.
- Mandatory tasks: every Documentation Updates row is done, as earlier attempts checked. Group 8 changed no indexed doc that needs a row. I added no `docs/failures.jsonl` entry: the overrun is a gate result in this build, routed through the gap below, not a product bug or a flaky test.

## Identified Gaps Log

Gap count: 1
TASK 12: the DONE WHEN's per-folder `pnpm bkit:text:ceiling check` no longer passes: it exits 1 with "workflows: 56879 words is above the ceiling of 56870, over the ceiling by 9 words", all from `.bkit/core/workflows/bkit-plan.md` (+9). The 9 words are Task 26's three `Invocation id: {INVOCATION}.` / `Invocation id: {UPDATE_INVOCATION}.` additions (`bkit-plan.md:281`, `:427`, `:552`); holistic attempt 2-1 measured workflows at exactly 56870 before group 8. The runbook's instruction-meter rule requires each affected group boundary to match its recorded ceiling. Fix: recover 9 words in workflow passages this branch already added or touched, keeping Task 26's three Invocation ids and every rule, then re-run the check; only the owner raises a ceiling, so if faithful edits cannot recover the words, stop and show the owner the measured delta and diff — Fixable: true
