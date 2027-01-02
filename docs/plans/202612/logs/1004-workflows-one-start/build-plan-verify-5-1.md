Verdict: PASS
Failures: 0
Fixable: false
Tasks: 15
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 5

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Task 15 is satisfied, and no gap was found.

- **The change:** `start` now deletes the session's `issue-*` files when they belong to another issue, and records the new issue before it tries to read it. Files written after an exit 80 are therefore taken as the new issue's.
- **Evidence:** seven session scenarios ran on `dist/` before the fix (ea8168bb7) and now, in scratch repos with the tracker unreachable where the scenario needs it.
  - The task's own case on Linear and on Jira: before, `B` exits 80 again after the files of ENG-102 were written. Now it returns `go` with ENG-102, its title and `feat/eng-102-b`.
  - `build` with an open blocker saved for the first issue: the second issue exits 80 for its issue, then for its blockers, and then returns `go`. The first issue's blocker is not used.
  - GitHub, when the first issue was read by `gh` and the second read fails: the files written for the second are used.
  - Going back to the first issue with the second's files in place: the files are not used, and the issue is asked for again.
  - Three files are needed: one file alone still exits 80.
  - Two GitHub issues both read by `gh`: the same result on both builds.
- **Also repaired by the change:** when the owner corrected the issue after the first exit 80, and the first issue's files were already written, the old build started ENG-102 with the title of ENG-101. Now it asks for the files of ENG-102. The planned test does not cover this order of calls.
- **Tests run:** `workflows.test.ts` in full, 493 passed, exit 0. `scripts/gate/bkit-check-dist.mjs --ref=HEAD` exits 0.
- **Test-first audit:** enforced, 0 gaps, 0 unproven. The planned test failed on the second exit 80 for ENG-102, as the task says, and now passes. No `Taken over`, `Updated tests` or `Already landed` section.
- **Diff:** only `workflows.ts`, its test, its built file, two friction rows and this run's own files changed. No protected file changed.
- **Decision records:** none was needed to accept a gap.
- **Not run:** the gates, `pnpm build`, lint and type checks.

## Identified Gaps Log

None
