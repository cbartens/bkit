Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **Four new `--plan` behaviours have no verification task.** `Edge Cases` and `Architecture & Component Changes` promise them, but no `Derived Test Matrix` row, `TEST FIRST` line or `DONE WHEN` covers them: (1) the list of naming rows is still in the file when the word matches exceed the 50 KB cut; (2) a row that matches by words and also names the issue appears once; (3) a plan draft with a format error still supplies the files of its readable tasks; (4) `--plan` without `--fid` exits 2 and writes nothing. The first one carries criterion 4: if the list were appended before the cut, the deferrals would vanish again and every planned test could still pass. Add matrix rows and `TEST FIRST` tests for them to Task 3. It has 8 of 10 tests, so use two tests (1 with 2, and 3 with 4) or extend the scope of its planned `--plan` tests. The group has 18 of 25. (plan edit)
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:445`
  **Confidence:** likely
  **Evidence:** Edge Cases lines 110-115 and Architecture line 358 state the behaviours; matrix lines 135-142 and Task 3 lines 455-464 name none of them. Task 3 covers only the list's own cut and a missing plan file.

## OPTIONAL

- **The new cut notice breaks two existing tests that the plan says keep their expectations.** The plan changes the notice from "lines" to "rows", while `Verification Plan` says the `ledger-scan` tests keep their expectations and Task 3 names only fixture changes. Either keep the word "lines", or name the two assertion updates in Task 3 and correct the `Test Synchronization` line.
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:343`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/commands/workflow/context.test.ts:688` expects "kept 40 of 48 matching lines" and `:743` expects "kept 40 of 41 matching lines"; plan lines 343, 452 and 534.

- **The ship sweep is left out without an `Out of Scope` row or a deferral row.** Q3 recommends leaving it and filing a follow-up, but the item appears only in `Suggested Scope Expansion`, and no step or person is named to file the follow-up. Add an `Exempt` row with its `docs/deferrals.jsonl` key on the `Ledger rows` line, so the choice is not lost if Q3 goes unanswered.
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:228`
  **Confidence:** likely
  **Evidence:** Plan lines 204-208 and 245 against the table at lines 233-238 and the `Ledger rows` line 330; a search of `docs/deferrals.jsonl` for `793-oos-` keys finds only the three the plan lists.

- **The prompt index is missing from the documentation work.** Task 4 edits two review prompts, and the project rules require an update of `.bkit/core/.bkit/prompts.md` with any prompt edit. Add it to `Documentation Updates` and Task 5, or state that its two rows were checked and need no change.
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:389`
  **Confidence:** likely
  **Evidence:** `.agents/rules.md:232` (`Index updates`); `Documentation Updates` lines 394-398 and Task 5 lines 488-494 do not name the file.

- **Task 5 does not check its hand-written doc edits.** Its `DONE WHEN` covers generated copies, the word limits, prose lint and the package, all of which pass with the `jsonl.md`, `workflows.md` and `docs/testing.md` edits undone. Add one checkable outcome per file, for example that `jsonl.md` § Read Idiom shows `--terms` and that `workflows.md` no longer describes the `awk` scan.
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:496`
  **Confidence:** likely
  **Evidence:** Task 5 lines 488-491 against its `DONE WHEN` at line 496.

- **The packed-package check is narrower than the project rule.** For a prompt or workflow change, the rule asks for `bkit install`, `bkit upgrade` and `bkit check` from the packed tarball in an empty folder. Task 5 runs only `bkit ledgers query --terms` there. Add the three commands to its `DONE WHEN`.
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:496`
  **Confidence:** likely
  **Evidence:** `.agents/rules.md:236` (`Packed package check`).

- **Search time is not measured again on the built code.** Criterion 5 is met by a measurement taken before the search exists, and no task or verification step repeats it on the built `queryLedger`, which also counts words in every version of a key. Add one timing of the built command to `Verification Plan`, with what to do if it is far from the recorded 59.5 ms.
  **Location:** `docs/plans/202612/logs/793-search-ledger-rows/plan-v1-draft.md:529`
  **Confidence:** likely
  **Evidence:** Plan lines 20-31; `docs/decisions.jsonl` key `793-no-search-index-measured`, dated 2026-12-30; `Verification Plan` lines 531-551 hold no timing step.

## OUT OF SCOPE

None
