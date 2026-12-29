Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 19, 20, 21, 23
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 7

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Tasks 19, 20, 21, and 23 satisfy their `DONE WHEN` criteria in the group 7 diff and passed red-to-green in `build-tests-green-7-1.md` (`Enforced: true`, `Unproven: 0`, `Gaps: 1`).
  - Task 19: `runApplyMode` in `.bkit/core/engine/commands/workflow/test-proof.ts` fails closed on top-level `Verdict: FAIL` (`repairable: false`, `[bkit-tests] replay reviewer output invalid (...)`, `test-proof-apply` with `reviewerErrors: 1`, best-effort `.bkit/friction.jsonl` `tool-failure` append, zero `test-proof` rows committed).
  - Task 20: `runApplyMode` scrubs and caps reviewer `assertion` and `rationale` at 500 chars via `scrubBound(..., MAX_FAILURE_MESSAGE_CHARS)`, and `.bkit/core/engine/commands/workflow/summary.ts` scrubs and caps rendered `Test Proofs` assertion cells at 500 chars (`MAX_TEST_PROOF_ASSERTION_CHARS`).
  - Task 21: `testsReplayVerb` in `.bkit/core/engine/commands/workflow/test-proof.ts` inserts `preFixSha` into `distinctShas` only after `classifyReplaySkip()` returns `null` when scheduling a checkout batch.
  - Task 23: `buildBlock()` in `.bkit/core/engine/commands/workflow/run-facts.ts` resolves `Question: UNPROVEN` headers via `decisionDir` alongside `r.question === "UNPROVEN"` and folds `decision-answer` rows per `(file, q)` before counting `ownerWaivers`.
- Task 22 is left off `Tasks` due to 1 `Fixable: true` test-first audit gap (`not-green` in `build-tests-green-7-1.md`). The production fix is implemented in `.bkit/core/engine/commands/workflow/tests-base.ts` (`ProveAtParentFileResult.skipReason`/`reason` and per-file continuation on timeout/lock-refused) and `.bkit/core/engine/commands/workflow/test-proof.ts` (per-file skip handling preserving sibling `judgeRed` results), and every other assertion in `.bkit/core/engine/commands/workflow/tests-base.test.ts` passes, but line 1518 of the locked planned test asserts nonexistent `JunitCase` field `passed: false` instead of `state: "failure"` (`junit.ts:786`). Closing this gap requires a planned-test takeover task.
- Supplied decision files (`build-decision-1-1.md` through `build-decision-1-4.md`) cover Plan review, Group 1, Holistic, and Group 5; none apply to Group 7. No `bkit-text-ceiling.json` changes appear in `build-diff-7-1.md`.

## Identified Gaps Log

TASK 22: `.bkit/core/engine/commands/workflow/tests-base.test.ts` `preserves sibling file replay results when another file in the same preFixSha batch times out` — not-green — Fixable: true
