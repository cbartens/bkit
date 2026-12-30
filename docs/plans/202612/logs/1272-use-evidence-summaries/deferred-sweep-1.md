Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

The plan is `docs/plans/202612/1272-use-evidence-summaries-plan.md`. Its Task 2 was changed on 29 December 2026 by the owner's answer (option A, https://github.com/cbartens/bkit/issues/1272#issuecomment-8202342566), which is newer than the issue text and wins over it. Everything below was checked at `1b41a9a33`.

**Task 1: replace the hypothesis record with a list of causes checked**

- `Delivered` — No agent prompt matches the old pattern. A text search for `ReAct`, a `Reason` heading, `running record` and `every|each|all hypothes*` finds nothing in `.bkit/core/prompts` or in the rendered agents of the five hosts. The same search on `dev` finds the old lines 99, 100, 189 and 193 of the diagnosis prompt.
- `Delivered` — The report ends with `Causes Checked`, one `Cause {N}` block per cause with `Check`, `Evidence` and `Result` (`.bkit/core/prompts/bkit-debug-failure-diagnose.md:188-204`). The three steps that named `Hypotheses` now name `Causes Checked` (lines 75, 84 and 111).
- `Delivered` — Refuted and inconclusive checks stay in the report (lines 102-103). An `INCONCLUSIVE` result names the unknown (line 204), and a dismissal that a ledger row settles carries that row's key (lines 196 and 200).
- `Delivered` — The `Verdict` and `Mode` lines, the verdict step, the `SOAK` step and `Recommended Remediation` are untouched in `git diff dev...HEAD`. `bkit steps finish` still refuses a report with a missing or incomplete section, because it reads the section list from the prompt's template (`.bkit/core/engine/commands/workflow/steps.ts:456-463` and `600-616`), and no engine source changed.
- `Delivered` — The new scan is in `agent-wording.test.ts:286-343`, with refused and allowed examples. Both tests of the `Derived Test Matrix` are there (lines 301 and 330). `build-tests-green-final.md` records each as red first and passing now, with 0 gaps.
- `Delivered` — `agent-wording.test.ts`, `instructions.test.ts` and `workflow-shape.test.ts` pass: 3 files, 617 tests, run for this sweep.
- `Delivered` — `bkit check`, run from this branch's source, exits 0 with `0 write(s) would occur`, so every host copy matches its source.
- `Delivered` — `pnpm bkit:text:ceiling check` exits 0 with prompts at 89857. `scripts/gate/bkit-text-ceiling.json` is unchanged.
- `Delivered` — The index row (`.bkit/core/.bkit/prompts.md:431`), the instruction list (`.bkit/instructions.md:12577-12602`) and the test row (`docs/testing.md:930`) match the new wording.

**Task 2: check the revised agent on two real failures**

- `Delivered` — One headless Claude Code `2.1.358` session per failure started one agent, `bkit-debug-failure-diagnose`. Both sessions ended with `is_error: false`, and neither transcript contains `reasoning_extraction`. The agent file in the sample project is identical to this branch's.
- `Delivered` — Both reports are complete, with all 14 sections filled in. The lint report has 8 causes and the unclear failure has 5, each with `Check`, `Evidence` and `Result`. Refuted and inconclusive causes are kept in both.
- `Delivered` — `bkit steps finish` accepted both reports: each sample `status.jsonl` holds a `step-done` row for the diagnosis step with its report as the artifact. The `FAIL` verdict of the second report is the diagnosis of a failure nobody can explain, not a failed run.
- `Delivered` — Comment https://github.com/cbartens/bkit/issues/1272#issuecomment-8203816755 records the host, its version, both results and what the check does not cover, with the static checks in their own section. Its figures match the reports.

**Full test run:** `run-tests-2.md` records `pnpm bkit:gate:static-unit-integration` as `PASS` with 0 failures. It ran before the last merge of `dev` into this branch (`1b41a9a33`). This sweep did not repeat it. The three test files, `bkit check` and the word count above ran after that merge.

## Blocking Deferrals

None

## Test Coverage Review

None

`bkit branches scan-diff --disabled-tests --base=dev` exited 0 with an empty `disabled` list. The same command with the older base `dev~150` lists hits, so the scan works here. A separate read of the diff agrees: `agent-wording.test.ts` is the only test file changed, its one removed line is a comment, and no line adds a skip marker.

## Exempt Deferrals

**Ledger rows.** `bkit ledgers triage` put all four rows of this build in `Exempt` and wrote no row. It reports `not tested` for each one, because three are `LOW` and the fourth already has the reason `out-of-goal`. All four are in `docs/deferrals.jsonl` with status `OPEN`.

- `1272-use-evidence-summaries-challenge-low-bkit-core-engine-audits-repo-agent-wording-test-ts-289-f0dcd939`
  - Reason: `low-severity`. Declared by the build challenge on 30 December 2026, at `agent-wording.test.ts:289`.
  - Leaves uncovered: the new scan misses the old line `For each hypothesis, append the entry`, and it would refuse a harmless line that uses `log` as a noun beside `each hypothesis`. No current prompt has either line. The scan does refuse the other three old lines, so bringing the whole old block back fails the test.
- `1272-use-evidence-summaries-challenge-low-docs-plans-202612-logs-1272-use-evidence-summaries-build-holistic-gate-1-1-md-5-4e002b67`
  - Reason: `low-severity`. Declared by the build challenge on 30 December 2026, at `build-holistic-gate-1-1.md:5`.
  - Leaves uncovered: two commits of this branch (`c5d54e2c5` and `597ab2857`) still show a consumer's name and checkout path, so the branch must reach a remote only as one squashed commit.
  - State now: a search of the net diff finds no consumer name and no consumer checkout path. The row also asks for no run label, and that part is still open: `run-tests-1.md:15` and `run-tests-2.md:5-11` each show the label of another checkout's test run. The labels hold an issue number and no name.
- `1272-use-evidence-summaries-challenge-out-of-goal-bkit-core-prompts-bkit-debug-failure-diagnose-md-100-33a90134`
  - Reason: `out-of-goal`, severity `MEDIUM`. Declared by the build challenge on 30 December 2026, at `bkit-debug-failure-diagnose.md:100`.
  - Leaves uncovered: the append step does not tell the agent to stop the shell from expanding log text that it quotes. `dev` has the same `echo` and heredoc wording in its step 11, so this change removed no guard. Six prompts share the heredoc line, and the fix belongs to all of them.
- `1272-use-evidence-summaries-landing-review-low-debug-failure-diagnose-two-bullets-one-rule`
  - Reason: `low-severity`. Declared after the landing review on 30 December 2026, at `bkit-debug-failure-diagnose.md:102`.
  - Leaves uncovered: two bullets state one rule, that refuted causes and inconclusive checks both stay in the report.

**Items the plan declares out of scope** (`1272-use-evidence-summaries-plan.md:38-44`):

- The agents `bkit-design-review-1`, `bkit-design-review-2`, `bkit-design-spike` and `bkit-design-brainstorm-ideate-2`. The issue's review of 17 December 2026 found that none of them asks for a running record. The new scan reads every agent prompt, these four included, and passes.
- Turning off or weakening any host safeguard. The diff touches none.
- A live run of the whole Build or Debug workflow around the agent. The owner chose the smaller check on 29 December 2026 (option A, linked above). The live-check comment says that the workflow steps around the agent did not run.

**Conditions in the plan, advisory only:**

- The `Breaking Changes confirmed` box (line 56) is not ticked, and line 63 still calls question Q11 unanswered. The owner's answer is on record: `build-decision-1-1.md` holds `Q11 A` (Accept) of 29 December 2026, which covers both sensitive-file changes.
- The assumption that the old wording caused the reported stops (line 60) is unproven. The old wording was not run for comparison, and each failure ran once on one host. The plan and the live-check comment both say so. **If** a host stops the agent again → the issue stays open with that evidence (lines 28 and 60).

## Lazy Deferrals

None

## Handover Notes

None
