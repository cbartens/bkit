Verdict: CONCERNS
Failures: 6
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **Plan-check flagged a planned test name already in use.** The supplied plan check reports, verbatim: "TASK 2: `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` already holds a test named "the build, debug and design lines end in summaries listing every choice" — name the update to it in TEST FIRST, or give the new test a new name". The Task 2 bullet says the existing test is updated, but the check still lists it; reword the bullet so the update reads unambiguously as a change to the existing test (or rename the planned test) and re-run the check. (plan edit)
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:560`
  **Confidence:** proven
  **Evidence:** `docs/plans/202612/logs/1300-manager-s-answer/plan-generate-check.md:41` § Planned test names already in use; plan Task 2 TEST FIRST line 569.

- **The all-or-nothing refusal edge case has no test.** Edge Cases says one `--by=manager` call that answers Q1 (manager) and Q2 `Accept` (owner only) is refused with exit 7 and writes no row for Q1 either, but no `Derived Test Matrix` row and no `TEST FIRST` test asserts that nothing is written for the allowed question; add a row and a Task 4 test (Task 4 holds 10 tests, so swap or split per the per-task cap). (plan edit)
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:91`
  **Confidence:** likely
  **Evidence:** Edge Cases row at line 91; Derived Test Matrix lines 135-144 hold `takes Fix now and refuses Accept on a HIGH challenge finding`, which does not state the mixed call or the no-row outcome.

- **No test proves the owner-only readers still ignore a manager row.** The issue's "What should happen" bullet 2 (and Q1 A Success Criterion 4) requires ship's "Confirmed by you" lines and the owner-only `UNSETTLED` and `CHECK_HARM` pauses to keep ignoring `by: manager` rows, but no matrix row or task test covers it now that a writer for those rows exists; add rows and tests (for example in `summary.test.ts` and `decisions.test.ts`) on the task that adds the writer. (plan edit)
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:103`
  **Confidence:** likely
  **Evidence:** `plan-input-1.md:45` ("Code that only counts the owner keeps ignoring it"); plan line 203 criterion (4); Derived Test Matrix lines 108-153 have no such row.

- **The printed lines for an unclassified pause are untested.** The 2026-12-24 comment, taken into scope by Q4 (default A), lists the test "A point that is not in the table prints 'owner only'"; Task 6 tests only `PLAN_REVIEW`, which is in the table, and the `whoMayAnswer` unit test does not cover the `show` output; add a Task 6 matrix row and test for an unclassified `Question:` header. (plan edit)
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:148`
  **Confidence:** likely
  **Evidence:** `plan-input-1.md:237`; Derived Test Matrix rows 148-152; Task 6 TEST FIRST lines 655-658.

- **One catalog that names the old flag has no task.** `.bkit/core/.bkit/providers.md:323` says "`--by=manager` and `--by=headless` get no ask and no refusal on any host", but no task updates it and `Documentation Updates` omits it, while Task 7's DONE WHEN greps `.bkit/core/.bkit` for `by=headless` and would therefore fail; the issue's smallest fix asks for every doc naming the old values to change. Add the `providers.md` § Guardrails line to Task 7's UPDATE lines and to `Documentation Updates`. (plan edit)
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:665`
  **Confidence:** proven
  **Evidence:** `rg` over `.bkit/core/.bkit/providers.md` matched line 323; Task 7 UPDATE lines 665-672 and DONE WHEN line 676; `plan-input-1.md:124` ("every doc, prompt and host copy that names the old values").

- **The plan closes a deferral whose remaining work it parks without a record.** Context says this change closes `1153-manager-answer-command-and-attribution-readers` at ship, but `Suggested Scope Expansion` says the plan builds only its command and summary parts and leaves `via` / `words` checks, the harvest and `status.ts` split, and the `docs/observability.md` note for a later human call; that work would be dropped when the row closes. Either pull it into the runbook, or add an `Exempt` `Out of Scope` row with a new `docs/deferrals.jsonl` key on the `**Ledger rows:**` line and drop the row from the "closes at ship" list. (plan edit)
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:22`
  **Confidence:** likely
  **Evidence:** plan line 22 (closes list), line 259 (`Out of Scope: None`), line 266 (Suggested Scope Expansion row 1), line 390 (Ledger rows lists only decisions); `related-deferrals.md:3` description lists the parked parts.

## OPTIONAL

- **Narrative and Success Criteria are waiting on the owner.** They correctly carry the mandated `⚠️ MISSING` text, because a bug-shape issue has no Narrative or Success Criteria fields; Q1 routes the wording to the owner and the plan stops at Gate 1 until he answers.
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:49`
  **Confidence:** proven
  **Evidence:** `.bkit/trackers.md:167` (bug shape fields); plan Q1 at line 202.

- **Some open questions name identifiers before the plain-English decision, and two defaults are not in the set form.** Q2 opens with `status.jsonl` counts and `"by":"headless"`, Q6 with `bkit decisions record`, and Q7 with `.bkit/core/.bkit/workflows.md` before saying what is being decided; Q4's default reads "the plan as written (A)" and Q6's "the plan as written" names no letter, where the form is `the plan assumes A`.
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:207`
  **Confidence:** likely
  **Evidence:** plan lines 207, 222, 228, 232, 233.

- **Q3 option B has no planned test.** If the owner picks B, Task 2 gains a branch in `answerRerun` and "one test", but no matrix row or conditional `TEST FIRST` names it, so the build would add an unplanned test.
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:215`
  **Confidence:** likely
  **Evidence:** Q3 option B line 215; Derived Test Matrix has no managed-run re-run row.

- **Several edge cases rely on shared code paths rather than their own tests.** The command-level refusal for `CHECK_HARM`, `UNSETTLED`, `UNPROVEN` and `CHANGED_TESTS`, an unclassified header through `apply --by=manager`, `--reason` with a line break, and the `UNSETTLED` branch ignoring a `why: rerun` row have no matrix row; the parity test and the plan-review cases cover them only indirectly.
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:87`
  **Confidence:** likely
  **Evidence:** Edge Cases lines 87-96 against Derived Test Matrix lines 108-153.

- **Reuse Inventory rows record in-repo searches only.** No row records a framework built-in or current-practice search; for engine-internal capabilities that search is probably empty, but the row should say so.
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:367`
  **Confidence:** likely
  **Evidence:** Reuse Inventory lines 372-386, `Search performed` column.

- **Existing tests that seed `by: "headless"` objects are not on any UPDATE line.** `workflows.test.ts:7098`, `:7437`, `:7644`, `challenge.test.ts:3035` and `checks/tips/index.test.ts:377` seed such rows; if any feeds a reader without going through `parseStatusLines`, Task 1's reader switch breaks it and no task names the fix.
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:524`
  **Confidence:** possible
  **Evidence:** `rg` over `.bkit/core` for `by: "headless"`; Task 1 DONE WHEN line 524 asserts they "still pass" without naming them.

- **`whoMayAnswer` importing `SEVERITY` from `summary.ts` creates an import cycle.** `summary.ts:21` already imports from `./open-decision.js`; Task 3 makes `open-decision.ts` import back from `summary.ts`. Moving `SEVERITY` to a shared module avoids the cycle.
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:578`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/summary.ts:21`; Task 3 UPDATE line 578.

- **Two more related ledger rows go unmentioned.** `1180-oos-manager-answer-kind` (TRIAGED) defers exactly `--by=manager`, and `1155-ask-owner-change-challenge-low-bkit-core-workflows-bkit-build-md-218-92f9b6fd` concerns a manager relaying a `Sensitive files` answer, which Task 3 now makes owner-only; neither is in the closes list or `Suggested Scope Expansion`.
  **Location:** `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md:22`
  **Confidence:** likely
  **Evidence:** `related-deferrals.md:26`, `:11`.

## OUT OF SCOPE

- **Gate re-run ignores a takeover in a later group.** Failure `later-group-takeover-invisible-to-gate-rerun` references this issue but concerns `decisions route` takeover scoping, not who answers; propose it separately.
  **Evidence:** `related-failures.md:1`.
