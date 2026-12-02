Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 3, 5, 6
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic. Build run 1, attempt 2, all six tasks in `1052-helper-timers-build-plan.md`, reviewed in the issue worktree against the supplied full feature diff, current source and saved execution evidence.

## Groups Verified

3 of 3 groups.

## Integration Gaps

1. Group 1 Task 2 supplies an unstable Darwin clock identity to the remaining-budget calculation consumed by Group 2 Task 4. An adjustment of `kern.boottime` during the same invocation reaches the clock-mismatch expiry branch. The caller then expires a helper before its charged budget is exhausted. This is one shared integration gap, detailed in the log below; it leaves Tasks 2 and 4 unsatisfied.

## Previously Attempted

`build-plan-verify-holistic-1-1.md` passed the original two groups before Task 6 and the demonstrated Darwin clock failure. Group reports `build-plan-verify-1-1.md` through `build-plan-verify-1-4.md`, `build-plan-verify-2-1.md` through `build-plan-verify-2-2.md`, and `build-plan-verify-3-1.md` through `build-plan-verify-3-2.md` retain the earlier findings. Their remediation logs preserve unsuccessful attempts and separate later passing checks. The earlier holistic PASS does not accept the newly demonstrated timer gap.

## Notes

This review used source, the supplied feature diff, task and remediation logs, test-first audits and existing receipts. No suite, gate, build or install was rerun. No source, plan, ledger or tracker was changed. The documentation index and relevant architecture, security, testing, observability, data-schema and capability guidance were available; the optional plan-currency report was absent. The existing shared-lock import-direction knowledge entry was considered.

- Task 1 is satisfied. JSON observation extends the authoritative machine-lock queue without changing plain output or scheduling. Verified waiters carry process start and ticket identity; held places remain distinct. The legacy single-line holder note is retained, with a separately published correlated identity. An older holder without verifiable identity remains unknown and still contributes to ambiguity. Template and adopted script agree. The four planned integration cases and the later holder-publication, compatibility and mixed-version corrections have completed passing evidence.
- Task 2 is not satisfied by the current Darwin adapter. The budget arithmetic itself charges running, held, unknown and ambiguous intervals and credits only consecutive observations of the same verified waiter. Snapshot scope, private publication and invocation checks are present. However, `helperClock` in `.bkit/core/engine/commands/workflow/tests.ts:2371` returns the complete adjustable `kern.boottime` text. `helperProgressBudget` compares that text at line 2302 and expires mismatches. Existing controlled-clock tests exercise an actual clock-domain change, but do not establish continuity when this Darwin wall-clock-derived value adjusts within one boot. The recorded real invocation proves that missing boundary coverage matters.
- Task 3 is satisfied. Optional diagnosis uses the existing one-file runner once per resolved failed file in the unchanged checkout. Fresh per-file logs, parsed cases and wrapper outcomes supplement the original reports without replacing original status or counts. Missing evidence, unresolved targets and setup failures remain unknown. Verified wrapper lock status is distinct from assertion wording; a diagnostic pass leaves causation unknown and original-red routing intact. The six planned cases pass, and Task 6 strengthens their case matching.
- Task 4 is not fully satisfied because its configured fallback consumes Task 2's premature zero directly. The authored workflow otherwise initializes before dispatch, polls while waiting, retains retries and ends monitoring after final verdict. Executor and both remediation paths propagate the same helper identity, including supplied gate commands. Required checks precede finalization; no-source-change remediation returns formal repeat gates to the caller. Source prompts, workflow, generated mirrors and renderer evidence retain those contracts. The three planned cases pass, but their structural checks cannot disprove the observed runtime expiry.
- Task 5 is satisfied. Its log supplies dispositions for all thirteen incidents and records the exact manager handoff and trial application. Milestone-wide activation remains explicitly conditional on landing, shared built-CLI verification, dispatch briefing and notification. Original failures and later diagnostics remain separate. No original deadline assertion was increased. Testing, observability and data-schema updates describe conservative charging, correlation, private snapshots and independent diagnostic generations. The plan contains no separate Documentation Updates table with outstanding rows.
- Task 6 is satisfied. Current `sameCase` requires the original name and available class/file identity, candidate uniqueness and protection against one candidate satisfying distinct originals. The correction checks an explicit original file even when path resolution falls back through classname. Wrong-class, wrong-file, duplicate, missing and positive-control cases preserve the original evidence. `tmp/1052-g3-fix-checks/red-001` records exit 1 with the new regression failing and 25 passing; `green-001` records exit 0 with all 26 passing, zero failures and zero errors. Generation and changed-files receipts both exit 0; the latter records PASS after the affected tests and static checks. The built implementation and independent Group 3 re-verification agree.

All seven Derived Test Matrix rows map to their owning task's DONE WHEN tests. Groups contain respectively 2 tasks/10 planned tests, 3 tasks/9 planned tests and 1 task/1 planned test, within the supplied group and per-task caps. The current test-first reports `build-tests-green-1-4.md`, `build-tests-green-2-2.md` and `build-tests-green-3-2.md` are enforced PASS with zero gaps and zero unproven cases. No updated, taken-over or loosened planned test requires restoration. Task 4's already-landed finalization-order test passed at red because existing prompts already satisfied it; its recorded negative controls reject early finalization and checks after verdict. `build-decision-1-1.md` directs the holder compatibility correction and accepts no remaining gap.

Original gate failures remain evidence, including the holder diagnostic assertion and Group 2's four distinct workflow assertions. Their subsequent corrections have separate passing receipts; exit-81 waits did not execute tests and are not counted as assertions. The supplied scoped upstream zero-file receipt/hook reconciliation at `bc405cb81`, with 257 passing tests, does not import the separate pause workflow or close the Darwin finding. Observation errors use the existing command diagnostic path, and the structured diagnostic result preserves unknown causation.

The installed-consumer receipt `tmp/1052-consumer-8mjn0jgn/receipt.json` shows unknown observations charged, 456.987 ms credited between verified waiting observations, and a subsequent running observation charged. It retains one original formal failure, a separate diagnostic PASS with unknown cause, and intact original artifacts. Its base result remains unknown in the scratch fixture. This validates the covered installed path without proving stable Darwin boot identity.

For the timer gap, the final two records in `tmp/1052-group3-code-mwx116pu.observations.log` show 68,405.772 ms remaining, followed 20,482.659 ms later by unknown state and zero remaining. Charging the entire interval still leaves 47,923.113 ms. The preceding now/charged/credited arithmetic recovers the original start exactly: 1,490,714,562.133375 ms. The initialization value 1794175061.074962 is supplied from the original orchestration record and recorded in failure key `darwin-helper-budget-uses-adjustable-boot-time`; the observation log itself does not retain that initial clock. The retired snapshot supplies the final value 1794175060.983578. Their 91.384 ms adjustment agrees with the current mismatch branch. A second remediation observation loses 957,292.829 ms remaining after only 20,227.871 ms; it corroborates early expiry, but its prior clock identity is not in that observation log, so this review does not independently attribute that second trigger to the same timestamp adjustment.

The stable per-boot identity correction and its regression coverage fit the existing plan; no new owner choice is needed. Subsequent formal holistic and final build checks remain the caller's workflow obligations.

## Identified Gaps Log

INTEGRATION: Tasks 2 and 4 (Groups 1 and 2), MEDIUM — `.bkit/core/engine/commands/workflow/tests.ts` `helperClock` uses the adjustable Darwin `kern.boottime` string as the clock-domain identity. During one recorded invocation that value changed from 1794175061.074962 to 1794175060.983578; `helperProgressBudget` treated it as discontinuity and returned zero remaining, which `.bkit/core/workflows/bkit-build.md` uses to expire the helper. The original observations show 68,405.772 ms remaining only 20,482.659 ms before expiry, leaving at least 47,923.113 ms even with full interval charging. This violates correctly charged fallback expiry and is the OPEN `darwin-helper-budget-uses-adjustable-boot-time` finding, not a legitimate timeout or accepted deferral. Replace the Darwin identity source with a stable per-boot identifier and add controlled adapter/CLI coverage proving same-boot continuity across timestamp adjustments and separate invocations, genuine boot-change rejection, and conservative unreadable-identity handling. Preserve existing waiter identity checks, budget limits and original execution evidence — Fixable: true
