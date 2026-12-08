Verdict: PASS
Failures: 0
Fixable: false
Tasks: 23, 24, 25
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 8

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Inputs read: `build-brief-8-1.md` (the only Group 8 brief; no `Deviations` section), `build-diff-8-1.md` (one line: no change in `bcb7d9aac...HEAD` outside `docs/plans/**`), `build-plan-tests-8-log.md`, `build-plan-tasks-8-log.md`, `build-tests-green-8-1.md`, `build-plan-current.md` (`Verdict: PASS`, `Affected: 0`), `.agents/rules.md` from `bkit:end` on, `.agents/docs.md`. No earlier `build-plan-verify-8-*.md` exists. The diff is empty, so I judged the tasks against the committed test file and fixture. `git status --porcelain` shows neither path changed in the working tree. Both were last changed in `7691b8114` / `1520300d4` / `954cdecf7`.
- Decision records via `bkit decisions answers`: `build-decision-1-1.md` to `1-5.md` hold only `Verify` "Try again" answers. `build-decision-1-6.md` (owner, `assumed: false`) answers Tasks 19-22 and creates fix tasks 29-31. No record names Tasks 23-25, and none was needed.
- Test-first audit `build-tests-green-8-1.md`: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. It has no `Updated tests` or `Already landed` sections, so nothing was loosened. Its `Taken over` section lists all three tests, each judged below as a new planned test of its task:
  - TASK 23 `lost work › single-file restore of a modified path is a hard deny` (`guardrails-tiers.integration.test.ts:466-473`), taken over from TASK 7. The only rewrite moves the literal `git checkout -- a.txt` into the fixture (`CHECKOUT_ONE`, `:407`). `tests/fixtures/guard-tiers/lost-work.json:95` holds the same string. The test still modifies `a.txt` in the feature worktree and asserts `{ tier: "deny", table: "hard" }` for both the restore and the checkout. That matches `Derived Test Matrix` row 205 (owner TASK 7) and the TASK 23 row 272.
  - TASK 24 `lost work › a forced git clean -x or -X counts as at risk on a clean tree` (`:493-506`), taken over from TASK 7. `git clean -fdx` and `git clean -fX` now come from `lostWork` (`lost-work.json:92-93`), with the same strings. The test still asserts a clean `git status`, a hard deny for both, and that `git clean -fd` on the same clean tree runs. That matches row 206 and row 273. `probe(list, "git clean -fd")` matches the exact entry at `:91`, not `-fdx`, because a prefix match needs a following space.
  - TASK 25 `main checkout › a branch switch, stash push and plain reset, restore and clean are refused once` (`:528-543`), taken over from TASK 8. `git switch side` and `git checkout side` now come from `mainCheckout` (`lost-work.json:99`), with the same strings. The test still asserts `refuse-once` for all six commands in the main checkout. That matches row 211 and row 274.
- None of the rewrites removes or weakens an expectation: they read the same command strings from a fixture, which keeps guarded command text out of the test source.
- The tests are real integration tests, with no mocks. Each one builds a temp git repo with a linked `.worktrees/1143-demo` worktree (`beforeEach`, `:114-123`). It runs the real hook parts (`shell-lex.js`, `guardrails-cmd.js`, `guardrails-deny.js`, `guardrails-tiers.js`, `guardrails-context.js`) in a `vm` context, through `withGuardContext` and `classifyShell` (`:348-373`). A text search for `vi.mock` in the file found nothing.
- Check run this attempt: `pnpm -s exec vitest run .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts --reporter=verbose` reported `Test Files 1 passed (1)`, `Tests 28 passed (28)`. The three DONE WHEN tests passed in 90ms, 132ms and 134ms.
- Mandatory checks: `Derived Test Matrix` rows 272-274 name Tasks 23-25, and each test is in its task's `DONE WHEN`. No task broke a test. No `Documentation Updates` row names Tasks 23-25. `docs/observability.md` does not apply, because the group changes only tests.
- I wrote no `docs/failures.jsonl` rows, because I found no bug or flaky test. No host refused any call.

## Identified Gaps Log

None
