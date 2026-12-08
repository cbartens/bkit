Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: none
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3, attempt 1. Task 6 was reviewed against `build-brief-3-1.md` and the complete group diff from `4e2afdc365b08e246cd2eae53d324fe4ca41f5e1` through the Task 6 code commit `2f34fbf5a0ea96aa440b785e6b4e9575bfae450a`.

## Groups Verified

None.

## Integration Gaps

None. This is a group review. The separate Darwin clock finding is carried below for holistic verification.

## Previously Attempted

None for Group 3. `build-challenge-1.md` supplied the original diagnostic identity finding. `build-decision-1-1.md` concerns Group 1 holder compatibility and accepts no Task 6 gap.

## Notes

- Group 3 contains one task and one planned integration test, within the supplied caps. Its Derived Test Matrix row names the same test and Task 6. The group introduces no separate documentation-update row. Required architecture, security, testing, observability, data-schema and capability documents were available. The optional plan-currency report and prior Group 3 verification/remediation reports were absent.
- The planned test invokes the registered `tests base --diagnose` command through real temporary Git checkouts and a declared file runner. It checks the original class mismatch, a diagnostic file mismatch, duplicate candidates and an exact-match positive control, while comparing the original log, report and status bytes. The implementation adds name/class checks, normalized diagnostic-file validation, candidate uniqueness and protection against one result satisfying distinct original identities. The added inverse-ambiguity test also preserves literal duplicate-original handling. Source and built `dist/commands/workflow/tests-base.js` contain the same change.
- The code commit adds only the new inverse-ambiguity test to the integration file. The planned test remains unchanged from its tests commit. `build-tests-red-3-1.md` records the intended actual `PASS` versus expected `unknown` failure before the fix. `build-tests-green-3-1.md` records enforced PASS with zero gaps and zero unproven cases. No loosened, updated or taken-over planned tests were found.
- Saved `green-039` evidence reports 25 passed with zero failures or errors. `generate-044` exits 0 with 290 renderer tests passed. `changed-007` exits 0/PASS with 3,053 related tests and 1,292 named tests passed, followed by successful lint, format and type checks. These completed results remain valid for their covered cases. The conflicting-original-file edge in the gap below is established by source tracing and is absent from those fixtures.
- Task 6 remains unsatisfied because diagnostic matching can discard an available original file identity during `caseFile` fallback. Preserve the current passing cases and add coverage for an untracked original file alongside a class resolving to another tracked file. Establish the original file's compatibility with the candidate before accepting that candidate as evidence of the original failed case.
- The OPEN `darwin-helper-budget-uses-adjustable-boot-time` ledger entry belongs to Group 1 Task 2 and its Group 2 Task 4 workflow integration. In `tests.ts`, `helperClock` returns the full `kern.boottime` string on Darwin, and `helperProgressBudget` expires unequal clock identities. The saved observations show 68,405.772 ms remaining, followed 20,482.659 ms later by an expired unknown snapshot with zero credit. Even charging that entire interval leaves 47,923.113 ms. The retired snapshot contains the final boot timestamp, while the ledger records the original timestamp recovered from the orchestration transcript. The claimed 91.384 ms timestamp change agrees with the implemented failure path. This remains a fixable whole-feature correctness concern requiring independent holistic review and stable Darwin boot identity coverage. Group 3 changes no timer code. Neither expired budget was reset by this verification.

## Identified Gaps Log

TASK 6: `.bkit/core/engine/commands/workflow/tests-base.ts` `sameCase` — A diagnostic can still supply a different file for an original case whose file attribute is untracked. With only `tests/a.test.ts` tracked, an original failed case named `works`, classname `tests/a.test.ts`, file `tests/missing.test.ts` resolves through `caseFile` to `tests/a.test.ts` (lines 69–81). A single passed diagnostic case with the same name/class and file `tests/a.test.ts` satisfies `sameCase` (lines 156–159), candidate uniqueness and original uniqueness, so the comparison becomes PASS. The original available file identity is lost, violating the DONE WHEN requirement that a different file cannot supply the match. Validate that original file identity against the candidate and add a regression retaining the original failure artifacts — Fixable: true
