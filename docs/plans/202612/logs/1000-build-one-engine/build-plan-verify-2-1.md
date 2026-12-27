Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 6, 7, 9
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None for Group 2. `build-plan-verify-1-2.md` records the original failures transferred to Tasks 6–9.

## Notes

Verified Tasks 6–9 against `build-brief-2-1.md`, the complete 161-line `build-diff-2-1.md`, both red reports, the green audit, task logs and current files on `feat/1000-build-one-engine`. Only this report was created. No tests, gates, build, generation, fixes or commits were run by this verifier. Passing results below are recorded execution evidence, not independent reruns.

Tasks 6, 7 and 9 satisfy their DONE WHEN fields. Task 6 retains both loops, source/plan/no-change cases and fixed counts 1/0/absent. Its excluded log path correctly replaces root `notes.md`, which SOURCE_PATHS counts as source. Task 7 retains every invalid invocation and missing-row assertion, then checks dispatcher exit 2 and `[bkit-loops] post-fix git diff failed`; the handler still throws CommandError. Task 9 retains the answered holistic retry at Step 9/1, unanswered reruns at Step 8/7 and Step 10/4, zero allowances, and real-commit counts/resume assertions. The separate counts test retains verify/holistic/tests and all assertions while replacing its conditional with a mapping and committing verification state.

The prior exact failures were Task 6 `verify none 1: expected 'continue' to be 'pause' // Object.is equality`, Task 7 `promise resolved "{ code: 2, json: {}, …(1) }" instead of rejecting`, Task 8 `verify owner PASS 1: expected 'pause' to be 'continue' // Object.is equality`, and Task 9 `expected undefined to match object { number: 8, subStep: 7 }`. The fresh enforced green audit passes Tasks 6, 7 and 9 and preserves Task 8's same observed failure. The takeover diffs repair setup or assertion boundaries without dropping behavioral expectations. No test-loosened finding applies.

Unproven: Task 9 `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps`. Both red attempts stopped on `vitest(no-conditional-in-test)` in the separate counts test at line 1694. Its green result does not establish a behavioral red. Per the audit contract, this remains an end-of-build owner question, not an unresolved gap. Tasks 6 and 7 are recorded taken-over and passing after rewrite, not proven failing; that status alone is no gap.

`tmp/1000-g2-changed.log` records 229 related and 228 named passing tests, clean lint and both typechecks, but the command verdict remains FAIL because formatting failed. The task log reports a later targeted formatting pass. Generation ran after the changed check began and records 308 passing tests; its timing does not erase the earlier gate failure. The workflow owns that gate outcome. It is not a second task gap under this Group verification contract.

Task 8's observed failure remains a fixture defect: open-decision.ts itemProblem rejects its authored Source changed/Gate headers and its Decide option with zero authored questions. Removing the duplicate Q1 alone did not make the fixture valid. A further code-inspection prediction, not an executed failure, concerns the holistic FAIL/max=1 case: loops.ts counts prior completed holistic fixes plus one and exhausts only when used > max. This fixture has no prior fix, so it does not represent an exhausted holistic allowance. Preserve all twelve outcomes by constructing the intended boundary, including a completed holistic fix and matching attempt 2 on its check and both gate rows. The current fixture gate helper hardcodes attempt 1; a check-only attempt change would lose gate matching. Keep the engine's existing limit semantics.

The four Group 2 matrix rows map to the four named TEST FIRST cases and their DONE WHEN reference to the named test. Four tasks/four tests across two files stay within the supplied caps. They use real temporary Git repositories and persisted decision/status files; bkit has no database boundary here. The changed dispatcher assertion preserves the documented stderr diagnostic contract. No documentation or ceiling edit is assigned to this group. The plan-wide documentation/catalog and final validation work remains assigned to Groups 3–4 and is not marked complete by this report. No gap acceptance is claimed from the supplied decision records. Unrelated friction and #910 changes are outside this judgment.

## Identified Gaps Log
TASK 8: `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance` — not-green: `verify owner PASS 1: expected 'pause' to be 'continue' // Object.is equality`. The takeover still authors engine-owned Source changed/Gate headers and offers Decide with no authored questions, so itemProblem rejects the setup. A further unexecuted holistic allowance mismatch is described in Notes. Use the supported test-first takeover route to repair the fixture while retaining both loops, both answer paths, green/red outcomes and allowance boundaries; preserve the observed failure and distinguish predicted cases. — Fixable: true
