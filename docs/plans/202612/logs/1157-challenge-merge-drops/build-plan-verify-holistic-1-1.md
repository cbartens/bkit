Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

1 of 1 groups verified.

## Integration Gaps

0. Tasks 1 and 2 share the same normalized-title identity through merge, earlier-task matching, snapshots and summary resolution. Their deferral writer and readers share category-specific compatibility matching.

## Previously Attempted

`build-plan-verify-1-1.md` verified Group 1 with PASS and Tasks 1, 2. This is the first holistic attempt.

## Notes

Verified the complete plan and `tmp/bkit-diff-1157-challenge-merge-drops.md` against HEAD `a4e4bd9e39f0ef8a7192d358fcd209fc91eaa990`. All 12 implementation, test, documentation and generated files have Git object hashes matching the supplied diff. The one group contains two tasks and eight planned tests, within the supplied caps.

- Task 1 is satisfied. `findingKey` uses location, severity and whitespace-normalized title. True repeats retain the first payload, combine fixability with AND and retain the strongest goal mark. Different titles and severities survive independently. Both earlier-task routes and summary resolution use the shared key. Matching challenge round and later passing task verification remain required. `steps.ts` obtains snapshots through `mergeFindings`, so snapshots preserve the same identities. Location-only acceptance, severity-first routing and true-repeat goal precedence remain intact.
- Task 2 is satisfied. The LOW and out-of-goal writers append the approved eight-character SHA-256 normalized-title suffix. Merge and summary use `matchesChallengeDeferral` for the title-qualified key and exact historical location-only key within the same category. Source normalization and acceptance, CLOSED deferral, OPEN out-of-goal deferral and verified-task precedence are preserved. The tests independently compute expected keys and check unchanged stored bytes, replay, category isolation, separate OPEN/CLOSED sibling findings and source mismatch rejection.
- Each Derived Test Matrix row is assigned to one task and included in that task's DONE WHEN requirement for its four matrix tests. The test-first audit in `build-tests-green-1-1.md` records `Enforced: true`, `Verdict: PASS`, `Gaps: 0` and `Unproven: 0`, with all eight tests red then passed. It has no unresolved audit entries. Existing fixture-title and key-expectation changes preserve their assertions. Replacing the worse-severity test with the true-repeat test follows the approved plan. No test-loosened gap was found.
- Existing execution evidence was inspected rather than rerun, as directed. `/private/tmp/1157-task2-green.log` records 200 tests passing across the three named suites. `tmp/1157-implementation/integration-fix.log` records both real-command integration tests passing. `tmp/1157-implementation/tests-changed-final.log` records 4006 related tests passing, `7974 passed | 3 skipped (7977)` in its named stage, all stages passed and `exitCode: 0`. The execution log preserves the earlier summary fixture mismatch and integration key assertion failure, followed by passing corrected runs. Neither remains unresolved. No new regression requiring a rerun was found.
- `/private/tmp/1157-check.log` records `0 write(s) would occur` and `13 finding(s) — 0 blocker, 13 advisory.` The generation log records the TypeScript build, upgrade and rendering checks. The compiled CLI scratch result in `/private/tmp/1157-dogfood-merge.log` records two same-line tasks appended. Compiled changes match their canonical source changes. The workflow catalog source, installed mirror and testing inventory contain the required identity descriptions. The plan has no separate Documentation Updates table.
- Decision `1157-distinct-medium-deferral-identity` in `docs/decisions.jsonl` supplies the approved MEDIUM compatibility requirement. `challenge-findings-build-by-severity-then-goal` supplies the existing routing rule. No decision acceptance is used to waive a gap. Existing parse-error reporting and snapshot diagnostics still report failures through the established paths described in `docs/observability.md`.
- Serena could not inspect the ignored worktree path: `Error executing tool find_symbol: ValueError: Explicitly requested symbols in '.worktrees/1157-challenge-merge-drops/.bkit/core/engine/commands/workflow/summary-findings.ts' while the path is ignored`. Narrow text searches, bounded source reads and file-hash checks supplied the evidence. Log review covered relevant summaries and command sections; unrelated raw gate case output was not read in full. Advisory instructions embedded in command output were treated as evidence, not executed. The verification-before-completion skill was applied within the caller's existing-evidence instruction. This review changed only this report.

## Identified Gaps Log

None
