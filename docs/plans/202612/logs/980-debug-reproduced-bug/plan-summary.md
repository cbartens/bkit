Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 2 deferral(s) from this run remain open

## Decisions Taken Without You

None

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/980-debug-reproduced-bug/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/980-debug-reproduced-bug/plan-v1-draft.md`, `docs/plans/202612/logs/980-debug-reproduced-bug/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/980-debug-reproduced-bug/related-deferrals.md`, `docs/plans/202612/logs/980-debug-reproduced-bug/related-failures.md`, `docs/plans/202612/logs/980-debug-reproduced-bug/plan-related-issues.md` |
| plan-review | CONCERNS | 7 | 1 | `docs/plans/202612/logs/980-debug-reproduced-bug/plan-review-1.md`, `docs/plans/202612/logs/980-debug-reproduced-bug/plan-review-2.md`, `docs/plans/202612/logs/980-debug-reproduced-bug/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/980-debug-reproduced-bug/plan-v2-reviewed.md`, `docs/plans/202612/logs/980-debug-reproduced-bug/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/980-debug-reproduced-bug/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/980-debug-reproduced-bug/plan-v1-draft.md`, `docs/plans/202612/logs/980-debug-reproduced-bug/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/980-debug-reproduced-bug/related-deferrals.md`, `docs/plans/202612/logs/980-debug-reproduced-bug/related-failures.md`, `docs/plans/202612/logs/980-debug-reproduced-bug/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/980-debug-reproduced-bug/plan-review-1.md`, `docs/plans/202612/logs/980-debug-reproduced-bug/plan-review-2.md`, `docs/plans/202612/logs/980-debug-reproduced-bug/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/980-debug-reproduced-bug/plan-v2-reviewed.md`, `docs/plans/202612/logs/980-debug-reproduced-bug/plan-update-check.md` |

## Acceptance Scenario

### Narrative

When `/bkit-debug [repro]` reproduces a bug (`Reproduced: YES`) and commits a reproducing test, and the very next Step 3 test run passes with no fix step having run, `/bkit-debug` currently routes `REPRODUCE_ATTEMPT` exit 1 to Step 10 (`--exceeded=step-10`) and closes with a `PASS` summary — telling the user the bug was fixed when the test failed to catch it (or the bug is intermittent) and nothing was fixed. In addition, when `/bkit-debug [repro]` reports `Reproduced: NO` on the local path, the summary prints only `- Reproduced: NO` without stating that nothing was reproduced and nothing was fixed; and when `/bkit-debug` runs without `[repro]` on a green test suite (no fix step, no reproduce step, and no selected CI run), `buildSummary` emits `PASS` recommending `/bkit-ship` even though `.bkit/core/.bkit/workflows.md` and decision `682-summaries-written-by-bkit` specify `CONCERNS`.

### Success Criteria

1. Before accepting an ordinary `Reproduced: YES`, the engine runs the named regression test against the pre-fix code with the test present. The result must show the named test failed on the assertion for the reported behavior. A passing or missing test, a load error, or a failure in a different test leaves the claim unproven. Cover both confirmed and unproven results through the debug workflow.
2. `bkit-debug.md` Step 3 sub-step 3 routes `REPRODUCE_ATTEMPT` exit 1 (`--exceeded=failure-path`) to **Failure Path** with `--max-exceeded` (triggering `handoverNeeded: true` and `debug-handover.md`) instead of Step 10, with no owner question in live or headless runs.
3. `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts` returns `FAIL` (with handover next step) when `workflow === "debug"`, `debug-failure-reproduce` reported `Reproduced: YES`, `debug-run-tests` ended `PASS`, and no fix step ran.
4. `buildSummary` returns `CONCERNS` with reason stating nothing was reproduced and nothing was fixed (and next step `/bkit-debug {ref} [repro]`) both when `Reproduced: NO` and when no fix step, no reproduce step, and no selected CI run exist.
5. Debug runs where a fix step ran and tests pass still end `PASS` recommending `/bkit-ship {ref}`, and runs with a selected CI run are not misclassified as no-fix/no-repro/no-CI.

The input's additional generated-output alignment requirement is implemented in Tasks 4 and 8 and checked in Verification Plan.

### Process Sketch

- **WHEN** the reproduction worker names a regression test **→ THEN** the engine executes it on the pre-fix revision with the candidate test present and checks the named assertion.
- **WHEN** that named assertion fails for the reported behavior **→ THEN** ordinary reproduction is accepted and the test run can proceed to a fix.
- **WHEN** the test passes, is missing, fails to load, or another test fails **→ THEN** reproduction remains unproven and the local result states nothing was reproduced and nothing was fixed.
- **WHEN** an accepted ordinary reproduction is followed by green tests without a fix **→ THEN** the run fails and writes a handover without asking the owner.
- **WHEN** a fix runs and the subsequent suite passes **→ THEN** the run retains its successful shipping recommendation.
- **WHEN** a local run has neither reproduction nor a fix nor selected CI evidence **→ THEN** the run reports concerns and recommends reproduction.

### Concrete Example

**Setup:** An operator runs `/bkit-debug [repro]` for a reported bug against a local green suite. The reproduction worker leaves a candidate regression test and names its expected failing assertion.

**Steps:**

1. The worker reports `Reproduced: YES` → the engine checks the named regression test at the engine-captured pre-fix revision with that test present.
2. The named assertion fails for the reported behavior → the engine records proof and permits the reproduction step to finish.
3. Step 3 passes without a remediation or soak step → the run takes Failure Path with `--max-exceeded` and writes `debug-handover.md`.

**Outcome:** The operator sees `FAIL` with a handover instead of a claim that the bug was fixed. If Step 1 cannot prove the named assertion, ordinary reproduction is not accepted.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `[repro]` reports `Reproduced: YES`, tests then `PASS`, no fix step ran (interactive or headless) | Step 3 exits 1 with `failure-path` and enters **Failure Path** with `--max-exceeded` so `@bkit-debug-abort-handover` writes `debug-handover.md`; no owner question; `buildSummary` also returns `FAIL` with handover next step. |
| `[repro]` reports `Reproduced: YES`, `debug-run-tests` fails, fix step runs, re-run passes | `FIX_ATTEMPT` exit 1 prints `step-9` first; run proceeds to Step 9 → Step 10 → Step 11 and closes `PASS` recommending `/bkit-ship {ref}`. |
| `[repro]` reports `Reproduced: NO` on local path (interactive or headless) | Step 5 routes to Step 10; `buildSummary` returns `CONCERNS` with reason `"Reproduced: NO — nothing was reproduced and nothing was fixed"`, next step `/bkit-debug {ref} [repro]`, no `Or:` line; Step 11 displays it verbatim without asking the owner. |
| `[repro]` reports `Reproduced: NO` with a selected CI run | Step 5 sub-step 3 still takes **Failure Path** immediately (unchanged). |
| No `[repro]`, local tests pass on attempt 1, no fix row, no reproduce row, no selected CI run | Step 3 routes to Step 10; `buildSummary` returns `CONCERNS` stating nothing was reproduced and nothing was fixed, with next step `/bkit-debug {ref} [repro]` and no `Or:` line. |
| No fix row and no reproduce row, but an unrelated step failed (e.g., `debug-failure-diagnose` FAIL) | `verdict` remains `FAIL` and `nextStep` stays `NEXT_STEP.debug.FAIL.line` (handover) — the `[repro]` next-step override applies only when `verdict === "CONCERNS"`. |
| Debug run with a `debug-failure-reproduce` row carrying `reproduced: "YES"` or `"NO"` on the status row when the artifact file is unread | `buildSummary` checks both `row.reproduced` and `reproText` (`^Reproduced:\s*(YES\|NO)\b`), handling both sources consistently. |
| Debug run with selected CI evidence (`workflow-meta.ciSelection != null` or `debug-run-tests` row with `source: "ci"` / `scope: "ci:*"`) | Not treated as the no-fix/no-repro/no-CI local-green case. |
| The named test passes, is absent, fails to load, or only a different test fails | The engine records unproven evidence, accepts no ordinary `YES`, and follows the existing local `NO` concern or selected-CI `NO` failure route. |
| A named test fails on an assertion unrelated to the reported behavior | The expected assertion signal does not match, so reproduction remains unproven. |
| Evidence belongs to another run, attempt, artifact contents, test contents or revision; the check was interrupted | Step completion refuses to accept `YES` until matching engine-owned proof exists. |
| The project cannot execute the named test through its declared runner, or its pre-fix revision is unavailable | Record the exact unavailable boundary as unproven; never substitute a whole-suite exit code or accept the worker's claim. |
| The pre-fix revision or copied test path escapes the repository | Reject the input before execution and preserve the original checkout and unrelated files. |
| Several named cases include both the expected failing assertion and a passing or differently failing case | The aggregate claim remains unproven because every named case must prove its expected assertion. |
| A new NO / ALREADY_FIXED artifact or a resumed legacy artifact reaches completion after the assertion header is introduced | New non-YES artifacts use `Assertions: []`; legacy NO / proven ALREADY_FIXED may omit it. A legacy ordinary YES without records is rechecked as unproven NO; no historical log is rewritten. |

## Open Questions

No scope questions remain: the owner approved the no-fix verdicts and ordinary engine proof, and kept default reproduction separate.

- **Assumption:** A project's declared named-file runner can produce the named test's assertion evidence → if it cannot, the claim remains unproven and the run reports the unavailable check; accepting `YES` would break the proof contract.
- **Assumption:** The already-fixed proof implementation supplies its shared detached-checkout execution before ordinary proof integrates with it → if unavailable, Group 2 waits for that shared capability rather than creating a second runner.
- **Assumption:** The test-routing plan may land before or after this change → if its router is present, its engine branch must carry the same reproduced-green failure outcome; restoring the deleted counters block would break the single-router contract.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #980
```

Or, to address the reasons first: `/bkit-plan #980`
