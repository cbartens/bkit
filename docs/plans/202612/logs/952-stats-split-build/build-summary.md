Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- build-plan-gaps-remediate (group 1) CONCERNS
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/analysis.ts:158, out of goal — deferred
- build-challenge round 2: HIGH .bkit/core/engine/commands/workflow/workflows.ts:443
- build-challenge round 2: MEDIUM .bkit/core/engine/commands/workflow/junit.ts:176
- build-challenge round 2: MEDIUM .bkit/core/engine/commands/workflow/junit.ts:109
- build-challenge round 2: MEDIUM scripts/harvest/bkit-harvest.mjs:3901
- build-challenge round 2: MEDIUM .bkit/core/engine/commands/workflow/run-facts.ts:94
- build-challenge round 2: LOW .bkit/core/engine/commands/analysis.ts:158
- build-challenge round 2: MEDIUM .bkit/core/engine/commands/analysis.ts:158, out of goal — deferred
- build-challenge round 2: MEDIUM .bkit/core/engine/commands/analysis.ts:791, out of goal — deferred
- build-plan-verify (group 7) CONCERNS
- 7 item(s) accepted without the owner (assumed; ship asks to confirm)
- 3 deferral(s) from this run remain open

Plan tasks: 29 of 29 ticked in `docs/plans/202612/952-stats-split-build-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Decisions Taken Without You

- build.verify Q1 — Verify: taken as B) Decide — the last round made progress (ask:false, LOCAL). Decided by step 3. (`docs/plans/202612/logs/952-stats-split-build/build-decision-1-1.md`)
- build.verify Q2 — Task 8: taken as B) Fix now — accepting a failing planned test breaks completeness over shortcuts, whereas a takeover task rewrites the broken fixture and proves the five emitters end to end (ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/952-stats-split-build/build-decision-1-1.md`)
- build.verify Q1 — Task 25: taken as B) Fix now — accepting a failing planned test breaks completeness over shortcuts, whereas a takeover task corrects the impossible `null` assertion to `"gate"` and proves the non-`tests` lock gating end to end (ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/952-stats-split-build/build-decision-1-2.md`)
- build.verify Q1 — Task 4 — `enforces time.split, activeSpans and steps.split totals against totalMinutes and accepts idle null`: taken as A) Accept — the test already failed red before implementation in Group 2, Step 14 only removed a type-suppression cast for `bkit:slop:delta` with zero assertion changes, and Step 12 passed the full suite (ask:false, LOCAL). Decided by step 2. Needs your confirmation: ship asks. (`docs/plans/202612/logs/952-stats-split-build/build-decision-1-3.md`)
- build.verify Q2 — Task 5 — `populates run and per-step five-way splits, activeSpans and testsLock when split options are supplied`: taken as A) Accept — the test already failed red before implementation in Group 2, Step 14 only removed a type-suppression cast for `bkit:slop:delta` with zero assertion changes, and Step 12 passed the full suite (ask:false, LOCAL). Decided by step 2. Needs your confirmation: ship asks. (`docs/plans/202612/logs/952-stats-split-build/build-decision-1-3.md`)
- build.verify Q3 — Task 8 — `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts`: taken as A) Accept — Task 11 took over the test via Decision Pause 1 without weakening any assertion, and the full integration suite passed all 2,804 tests in Step 12 (ask:false, LOCAL). Decided by step 2. Needs your confirmation: ship asks. (`docs/plans/202612/logs/952-stats-split-build/build-decision-1-3.md`)
- build.verify Q4 — Task 14 — `testsLockBlock excludes lock-free null-slot and refused spans from heldMinutes`: taken as A) Accept — the test already failed red before implementation in Group 4, Step 14 only removed a type-suppression cast for `bkit:slop:delta` with zero assertion changes, and Step 12 passed the full suite (ask:false, LOCAL). Decided by step 2. Needs your confirmation: ship asks. (`docs/plans/202612/logs/952-stats-split-build/build-decision-1-3.md`)
- build.verify Q5 — Task 19 — `stepsBlock isolates Object.prototype from __proto__ and constructor step names`: taken as A) Accept — the test already failed red before implementation in Group 5, Step 14 only removed a type-suppression cast for `bkit:slop:delta` with zero assertion changes, and Step 12 passed the full suite (ask:false, LOCAL). Decided by step 2. Needs your confirmation: ship asks. (`docs/plans/202612/logs/952-stats-split-build/build-decision-1-3.md`)
- build.verify Q6 — Task 23 — `workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row`: taken as A) Accept — the test already failed red before implementation in Group 7, Step 14 only removed a type-suppression cast for `bkit:slop:delta` with zero assertion changes, and Step 12 passed the full suite (ask:false, LOCAL). Decided by step 2. Needs your confirmation: ship asks. (`docs/plans/202612/logs/952-stats-split-build/build-decision-1-3.md`)
- build.verify Q7 — Task 27 — `timeBlock and stepsBlock keep single-event runs and within-5-minute start/close tails out of idle while preserving longer boundary idle gaps`: taken as A) Accept — the test already failed red before implementation in Group 7, Step 14 only removed a type-suppression cast for `bkit:slop:delta` with zero assertion changes, and Step 12 passed the full suite (ask:false, LOCAL). Decided by step 2. Needs your confirmation: ship asks. (`docs/plans/202612/logs/952-stats-split-build/build-decision-1-3.md`)

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 1 | - |
| build-worktree-setup | - | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-input-1.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | - |
| build-plan-current | PASS | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-current.md` |
| build-install-skills | - | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-install-skills.md` |
| build-group-start (group 1) | - | - | 1 | - |
| build-plan-tests (group 1) | PASS | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 0 | 2 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-1-2.md` |
| build-group-gate (group 1) | PASS | - | 2 | `docs/plans/202612/logs/952-stats-split-build/build-group-gate-1-2.md` |
| build-plan-gaps-remediate (group 1) | CONCERNS | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-gaps-remediate-1-1-log.md` |
| build-group-start (group 2) | - | - | 1 | - |
| build-plan-tests (group 2) | PASS | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 0 | 2 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-2-2.md` |
| build-plan-gaps-remediate (group 2) | PASS | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-gaps-remediate-2-1-log.md` |
| build-group-gate (group 2) | PASS | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-group-gate-2-2.md` |
| build-group-start (group 3) | - | - | 1 | - |
| build-plan-tests (group 3) | PASS | - | 2 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | - | 2 | `docs/plans/202612/logs/952-stats-split-build/build-tests-red-3-2.md` |
| build-plan-tasks (group 3) | PASS | - | 2 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 0 | 3 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-3-3.md` |
| build-plan-gaps-remediate (group 3) | FAIL | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-gaps-remediate-3-1-log.md` |
| build-decision | - | - | 3 | `docs/plans/202612/logs/952-stats-split-build/build-decision-1-3.md` |
| build-plan-verify-holistic | PASS | 0 | 6 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-holistic-1-6.md` |
| build-holistic-gate | PASS | - | 6 | `docs/plans/202612/logs/952-stats-split-build/build-holistic-gate-1-6.md` |
| build-plan-gaps-remediate-holistic | PASS | - | 2 | `docs/plans/202612/logs/952-stats-split-build/build-plan-gaps-remediate-holistic-1-3-log.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/952-stats-split-build/build-challenge-1.md`, `docs/plans/202612/logs/952-stats-split-build/build-challenge-2.md` |
| build-group-start (group 4) | - | - | 1 | - |
| build-plan-tests (group 4) | PASS | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | PASS | 0 | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-4-1.md` |
| build-group-gate (group 4) | PASS | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-group-gate-4-1.md` |
| build-group-start (group 5) | - | - | 1 | - |
| build-plan-tests (group 5) | PASS | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tests-5-log.md` |
| build-tests-red (group 5) | - | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-tests-red-5-1.md` |
| build-plan-tasks (group 5) | PASS | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tasks-5-log.md` |
| build-plan-verify (group 5) | PASS | 0 | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-5-1.md` |
| build-group-gate (group 5) | PASS | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-group-gate-5-1.md` |
| build-group-start (group 6) | - | - | 1 | - |
| build-plan-tests (group 6) | PASS | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tests-6-log.md` |
| build-tests-red (group 6) | - | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-tests-red-6-1.md` |
| build-plan-tasks (group 6) | PASS | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tasks-6-log.md` |
| build-plan-verify (group 6) | PASS | 0 | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-6-1.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/952-stats-split-build/build-challenge-1.md`, `docs/plans/202612/logs/952-stats-split-build/build-challenge-2.md` |
| build-group-start (group 7) | - | - | 1 | - |
| build-plan-tests (group 7) | PASS | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tests-7-log.md` |
| build-tests-red (group 7) | - | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-tests-red-7-1.md` |
| build-plan-tasks (group 7) | FAIL | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tasks-7-log.md` |
| build-plan-verify (group 7) | CONCERNS | 1 | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-7-1.md` |
| build-plan-gaps-remediate (group 7) | FAIL | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-gaps-remediate-7-1-log.md` |
| build-group-start (group 8) | - | - | 1 | - |
| build-plan-tests (group 8) | PASS | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tests-8-log.md` |
| build-tests-red (group 8) | - | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-tests-red-8-1.md` |
| build-plan-tasks (group 8) | PASS | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tasks-8-log.md` |
| build-plan-verify (group 8) | PASS | 0 | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-8-1.md` |
| build-group-gate (group 8) | PASS | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-group-gate-8-1.md` |
| build-group-start (group 9) | - | - | 1 | - |
| build-plan-tests (group 9) | PASS | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tests-9-log.md` |
| build-tests-red (group 9) | - | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-tests-red-9-1.md` |
| build-plan-tasks (group 9) | PASS | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tasks-9-log.md` |
| build-plan-verify (group 9) | PASS | 0 | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-9-1.md` |
| build-run-tests | PASS | 0 | 2 | `docs/plans/202612/logs/952-stats-split-build/run-tests-2.md` |
| build-failure-diagnose | PASS | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-failure-diagnose-1.md` |
| build-failure-remediate | PASS | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-failure-remediate-1-log.md` |

## Resolved Findings

- build-plan-tasks (group 3) FAIL, resolved by the Decision Pause (`docs/plans/202612/logs/952-stats-split-build/build-decision-1-1.md`), task 11 verified
- build-plan-gaps-remediate (group 3) FAIL, resolved by the Decision Pause (`docs/plans/202612/logs/952-stats-split-build/build-decision-1-1.md`), task 11 verified
- build-plan-tasks (group 7) FAIL, resolved by the Decision Pause (`docs/plans/202612/logs/952-stats-split-build/build-decision-1-2.md`), task 29 verified
- build-plan-gaps-remediate (group 7) FAIL, resolved by the Decision Pause (`docs/plans/202612/logs/952-stats-split-build/build-decision-1-2.md`), task 29 verified
- build-challenge round 1: HIGH .bkit/core/engine/commands/workflow/run-facts.ts:304, resolved by build-plan-verify (group 4, task 12)
- build-challenge round 1: HIGH .bkit/core/engine/commands/workflow/run-facts.ts:746, resolved by build-plan-verify (group 4, task 13)
- build-challenge round 1: HIGH .bkit/core/engine/commands/workflow/run-facts.ts:116, resolved by build-plan-verify (group 4, task 14)
- build-challenge round 1: HIGH .bkit/core/engine/commands/workflow/branches.ts:1008, resolved by build-plan-verify (group 4, task 15)
- build-challenge round 1: HIGH .bkit/core/engine/commands/workflow/tests-base.ts:1033, resolved by build-plan-verify (group 4, task 16)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/time-split.ts:330, resolved by build-plan-verify (group 5, task 21)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/tests.ts:3957, resolved by build-plan-verify (group 6, task 22)
- build-challenge round 1: HIGH .bkit/core/engine/commands/workflow/junit.ts:145, resolved by build-plan-verify (group 5, task 17)
- build-challenge round 1: HIGH .bkit/core/engine/commands/workflow/workflows.ts:380, resolved by build-plan-verify (group 5, task 18)
- build-challenge round 1: HIGH .bkit/core/engine/commands/workflow/run-facts.ts:241, resolved by build-plan-verify (group 5, task 19)
- build-challenge round 1: HIGH scripts/harvest/bkit-harvest.mjs:1586, resolved by build-plan-verify (group 5, task 20)
- build-challenge round 2: MEDIUM .bkit/core/engine/ledgers/telemetry.ts:2200, resolved by build-plan-verify (group 9, task 28)

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/952-stats-split-build/build-input-1.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | - |
| build-plan-current | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-current.md` |
| build-install-skills | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-install-skills.md` |
| build-group-start (group 1) | - | - | - |
| build-plan-tests (group 1) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-1-1.md` |
| build-group-gate (group 1) | FAIL | 1 | `docs/plans/202612/logs/952-stats-split-build/build-group-gate-1-1.md` |
| build-plan-gaps-remediate (group 1) | CONCERNS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-gaps-remediate-1-1-log.md` |
| build-plan-verify (group 1) | PASS | 2 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-1-2.md` |
| build-group-gate (group 1) | PASS | 2 | `docs/plans/202612/logs/952-stats-split-build/build-group-gate-1-2.md` |
| build-group-start (group 2) | - | - | - |
| build-plan-tests (group 2) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | CONCERNS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-2-1.md` |
| build-plan-gaps-remediate (group 2) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-gaps-remediate-2-1-log.md` |
| build-plan-verify (group 2) | PASS | 2 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-2-2.md` |
| build-group-gate (group 2) | PASS | 2 | `docs/plans/202612/logs/952-stats-split-build/build-group-gate-2-2.md` |
| build-group-start (group 3) | - | - | - |
| build-plan-tests (group 3) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | FAIL | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | CONCERNS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-3-1.md` |
| build-plan-gaps-remediate (group 3) | FAIL | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-gaps-remediate-3-1-log.md` |
| build-plan-verify (group 3) | CONCERNS | 2 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-3-2.md` |
| build-decision | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-decision-1-1.md` |
| build-plan-tests (group 3) | PASS | 2 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | 2 | `docs/plans/202612/logs/952-stats-split-build/build-tests-red-3-2.md` |
| build-plan-tasks (group 3) | PASS | 2 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 3 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-3-3.md` |
| build-plan-verify-holistic | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-holistic-1-1.md` |
| build-holistic-gate | FAIL | 1 | `docs/plans/202612/logs/952-stats-split-build/build-holistic-gate-1-1.md` |
| build-plan-gaps-remediate-holistic | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-gaps-remediate-holistic-1-1-log.md` |
| build-plan-verify-holistic | PASS | 2 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-holistic-1-2.md` |
| build-holistic-gate | PASS | 2 | - |
| build-challenge | CONCERNS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-challenge-1.md`, `docs/plans/202612/logs/952-stats-split-build/build-challenge-2.md` |
| build-group-start (group 4) | - | - | - |
| build-plan-tests (group 4) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-4-1.md` |
| build-group-gate (group 4) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-group-gate-4-1.md` |
| build-group-start (group 5) | - | - | - |
| build-plan-tests (group 5) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tests-5-log.md` |
| build-tests-red (group 5) | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-tests-red-5-1.md` |
| build-plan-tasks (group 5) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tasks-5-log.md` |
| build-plan-verify (group 5) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-5-1.md` |
| build-group-gate (group 5) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-group-gate-5-1.md` |
| build-group-start (group 6) | - | - | - |
| build-plan-tests (group 6) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tests-6-log.md` |
| build-tests-red (group 6) | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-tests-red-6-1.md` |
| build-plan-tasks (group 6) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tasks-6-log.md` |
| build-plan-verify (group 6) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-6-1.md` |
| build-plan-verify-holistic | CONCERNS | 3 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-holistic-1-3.md` |
| build-holistic-gate | PASS | 3 | `docs/plans/202612/logs/952-stats-split-build/build-holistic-gate-1-3.md` |
| build-plan-gaps-remediate-holistic | PASS | 3 | `docs/plans/202612/logs/952-stats-split-build/build-plan-gaps-remediate-holistic-1-3-log.md` |
| build-plan-verify-holistic | PASS | 4 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-holistic-1-4.md` |
| build-holistic-gate | PASS | 4 | `docs/plans/202612/logs/952-stats-split-build/build-holistic-gate-1-4.md` |
| build-challenge | CONCERNS | 2 | `docs/plans/202612/logs/952-stats-split-build/build-challenge-1.md`, `docs/plans/202612/logs/952-stats-split-build/build-challenge-2.md` |
| build-group-start (group 7) | - | - | - |
| build-plan-tests (group 7) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tests-7-log.md` |
| build-tests-red (group 7) | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-tests-red-7-1.md` |
| build-plan-tasks (group 7) | FAIL | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tasks-7-log.md` |
| build-plan-verify (group 7) | CONCERNS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-7-1.md` |
| build-plan-gaps-remediate (group 7) | FAIL | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-gaps-remediate-7-1-log.md` |
| build-decision | - | 2 | `docs/plans/202612/logs/952-stats-split-build/build-decision-1-2.md` |
| build-group-start (group 8) | - | - | - |
| build-plan-tests (group 8) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tests-8-log.md` |
| build-tests-red (group 8) | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-tests-red-8-1.md` |
| build-plan-tasks (group 8) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tasks-8-log.md` |
| build-plan-verify (group 8) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-8-1.md` |
| build-group-gate (group 8) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-group-gate-8-1.md` |
| build-group-start (group 9) | - | - | - |
| build-plan-tests (group 9) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tests-9-log.md` |
| build-tests-red (group 9) | - | 1 | `docs/plans/202612/logs/952-stats-split-build/build-tests-red-9-1.md` |
| build-plan-tasks (group 9) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-tasks-9-log.md` |
| build-plan-verify (group 9) | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-9-1.md` |
| build-plan-verify-holistic | CONCERNS | 5 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-holistic-1-5.md` |
| build-holistic-gate | FAIL | 5 | `docs/plans/202612/logs/952-stats-split-build/build-holistic-gate-1-5.md` |
| build-plan-verify-holistic | PASS | 6 | `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-holistic-1-6.md` |
| build-holistic-gate | PASS | 6 | `docs/plans/202612/logs/952-stats-split-build/build-holistic-gate-1-6.md` |
| build-run-tests | FAIL | 1 | `docs/plans/202612/logs/952-stats-split-build/run-tests-1.md` |
| build-failure-diagnose | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-failure-diagnose-1.md` |
| build-failure-remediate | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/build-failure-remediate-1-log.md` |
| build-run-tests | PASS | 2 | `docs/plans/202612/logs/952-stats-split-build/run-tests-2.md` |
| build-decision | - | 3 | `docs/plans/202612/logs/952-stats-split-build/build-decision-1-3.md` |

## Challenge

- Task 12 — HIGH — ticked (`docs/plans/202612/952-stats-split-build-plan.md`)
- Task 13 — HIGH — ticked (`docs/plans/202612/952-stats-split-build-plan.md`)
- Task 14 — HIGH — ticked (`docs/plans/202612/952-stats-split-build-plan.md`)
- Task 15 — HIGH — ticked (`docs/plans/202612/952-stats-split-build-plan.md`)
- Task 16 — HIGH — ticked (`docs/plans/202612/952-stats-split-build-plan.md`)
- Task 17 — HIGH — ticked (`docs/plans/202612/952-stats-split-build-plan.md`)
- Task 18 — HIGH — ticked (`docs/plans/202612/952-stats-split-build-plan.md`)
- Task 19 — HIGH — ticked (`docs/plans/202612/952-stats-split-build-plan.md`)
- Task 20 — HIGH — ticked (`docs/plans/202612/952-stats-split-build-plan.md`)
- Task 21 — MEDIUM — ticked (`docs/plans/202612/952-stats-split-build-plan.md`)
- Task 22 — MEDIUM — ticked (`docs/plans/202612/952-stats-split-build-plan.md`)
- Task 23 — HIGH — ticked (`docs/plans/202612/952-stats-split-build-plan.md`)
- Task 24 — MEDIUM — ticked (`docs/plans/202612/952-stats-split-build-plan.md`)
- Task 25 — MEDIUM — ticked (`docs/plans/202612/952-stats-split-build-plan.md`)
- Task 26 — MEDIUM — ticked (`docs/plans/202612/952-stats-split-build-plan.md`)
- Task 27 — MEDIUM — ticked (`docs/plans/202612/952-stats-split-build-plan.md`)
- Task 28 — MEDIUM — ticked (`docs/plans/202612/952-stats-split-build-plan.md`)
- Out of goal, MEDIUM, deferred: 952-stats-split-build-challenge-out-of-goal-bkit-core-engine-commands-analysis-ts-158-88e0d2a5 — Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/commands/analysis.ts:158: Prototype-key `cause` or `by.workflow` values in unvalidated `.bkit/stats.jsonl` rows corrupt `computeFailureStats` counts and stats output. Done when: `computeFailureStats` accumulates `causeCounts` and `workflowCounts` in `Map<string, number>` instances (and coerces non-string values to `"unknown"`) so unvalidated `.bkit/stats.jsonl` rows parsed via `foldFrom` / `parse` (per `docs/security.md` § Input validation) with `"toString"`, `"constructor"`, or `"__proto__"` produce numeric counts instead of stringified native functions or silently dropped causes. Tests: `.bkit/core/engine/commands/analysis.test.ts` `computeFailureStats counts prototype-key cause and workflow names as numeric counts` fails on `causeCounts["toString"]` becoming a stringified function and `causeCounts["__proto__"]` being silently dropped
- LOW, deferred: 952-stats-split-build-challenge-low-bkit-core-engine-commands-analysis-ts-158-8aa3b760 — LOW build challenge finding at .bkit/core/engine/commands/analysis.ts:158: `computeFailureStats` accumulates `cause` and `workflow` counts in plain `{}` objects, corrupting counts when an unvalidated ledger row carries a prototype property name. Done when: `computeFailureStats` (`analysis.ts:157-183`) tallies `causeCounts` and `workflowCounts` in `Map<string, number>` instances (matching `stepsBlock` in `run-facts.ts:253` and `runRows` in `bkit-harvest.mjs:1586`, per `docs/security.md` § Untrusted Content & Prompt Injection) so unvalidated ledger rows carrying `"toString"`, `"constructor"`, or `"__proto__"` never produce string-concatenated counts, `NaN` sort comparisons, or dropped `"__proto__"` entries where `byCause` totals diverge from `failedRuns`.
- Out of goal, MEDIUM, deferred: 952-stats-split-build-challenge-out-of-goal-bkit-core-engine-commands-analysis-ts-791-acc500b2 — Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/commands/analysis.ts:791: Malformed `time.split`, `testsLock`, or `time.activeSpans` values in unvalidated `.bkit/stats.jsonl` rows crash `runAnalysis`, `bkit stats`, and `pnpm harvest` with unhandled `TypeError`. Done when: `computeBuildTimeSplit` and `computeTestsLockBusy` guard `time.split`, `testsLock`, and their numeric fields with runtime object/finite-number checks (matching `computeCompactionRereads` and `computeElapsedStats` in `analysis.ts`) and `mergeSpans` (`.bkit/core/engine/commands/workflow/time-split.ts:110`) skips non-array/non-pair entries before destructuring, so unvalidated `.bkit/stats.jsonl` rows parsed via `foldFrom` / `parse` (per `docs/security.md` § Input validation and `docs/observability.md` § Harvest — every repo, every chat) carrying `time.split: null`, `testsLock: null`, non-numeric split/lock fields, or `time.activeSpans: [null]` never throw `TypeError` in `runAnalysis`, `bkit stats`, or `pnpm harvest`. Tests: `.bkit/core/engine/commands/analysis.test.ts` `computeBuildTimeSplit and computeTestsLockBusy skip null or malformed split, testsLock and activeSpans fields without throwing` fails on `runAnalysis` throwing `TypeError` when a build outcome row carries `time.split: null`, `testsLock: null`, or `time.activeSpans: [null]`
- unmarkedConfidence: 20

## Tests

- Attempt 1: FAIL, failures -, ran `pnpm bkit:gate:static-unit-integration`
- Attempt 2: PASS, failures 0, ran `pnpm bkit:gate:static-unit-integration`

## Tests that changed hands

- TASK 8 → TASK 11: `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts` changed hands, not proven failing
- TASK 25 → TASK 29: `underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files` changed hands, not proven failing

## Risks and Action Items

- BLOCKED — Gap 1: TASK 8 `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts` — recorded TEST FIRST test cannot be edited in remediation; requires takeover rewrite to fix 3 fixture defects: (1) `status.jsonl` omits the unconsumed `step-done` `build-plan-tests` group 1 row required by `requireOpenPlanTestsStep`, causing `bkit tests red --group=1` to exit 2; (2) `.git/hooks/pre-push` invokes `ci push-gate` without required `--gate=${GATE}`; (3) untracked `docs/plans/202612/logs/952-span-test/status.jsonl` and `logs/*` dirty the working tree before `branches push`, preventing `runPushGate` (`tolerated=[]`) from writing the push receipt (`docs/plans/202612/logs/952-stats-split-build/build-plan-gaps-remediate-3-1-log.md`)
- BLOCKED — TASK 25: test `.bkit/core/engine/commands/workflow/junit.test.ts` `underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files` — line 435 asserts `expect(dbLock.lock).toBeNull()`, which `classifyLockOutcome` (`lib.ts:247`, return type `LockOutcome = "gate" | "lock-wait" | "could-not-run"`) cannot return; requires planned-test rewrite to `expect(dbLock.lock).toBe("gate")`. Production gating implemented in junit.ts, branches.ts, tests.ts, tests-changed.ts, and tests-base.ts. (`docs/plans/202612/logs/952-stats-split-build/build-plan-tasks-7-log.md`)
- BLOCKED — Gap 1: TASK 25 junit.test.ts non-tests lock status test — requires planned-test rewrite via takeover task: `.bkit/core/engine/commands/workflow/junit.test.ts:435` asserts `expect(dbLock.lock).toBeNull()`, which `classifyLockOutcome` (`.bkit/core/engine/commands/lib.ts:243-253`, return type `LockOutcome = "gate" | "lock-wait" | "could-not-run"`) cannot return; production gating (`status?.lock === "tests"`) is already implemented across `junit.ts`, `branches.ts`, `tests.ts`, `tests-changed.ts`, and `tests-base.ts`, and line 435 must be rewritten to `expect(dbLock.lock).toBe("gate")` (`docs/plans/202612/logs/952-stats-split-build/build-plan-gaps-remediate-7-1-log.md`)

## Recommended Next Step

```text
/bkit-ship #952
```
