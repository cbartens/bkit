Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

`build-plan-verify-1-1.md` (`CONCERNS`, 1 gap): a build that ran again after a failed build got no handover. `build-plan-gaps-remediate-1-1-log.md` records the fix. This attempt confirms that the gap is closed.

## Notes

- **TASK 1 is satisfied:** `failedRunHandover` now also reads a failed build's handover from `build-run-{n}/`, dated by the commit that wrote it and not by the move. With `dist/cli.js` on a throwaway repo, `workflows start --workflow=build` then `workflows input --workflow=build` writes the section after a first and after a second failed build. A second failed build without a handover adds none.
- **TASK 2 is satisfied:** `dist/` holds the same change as the source, and `bkit check` reports 0 writes.
- **Checks run in this step:** the 15 tests under `bkit workflows input` pass, and `instructions.test.ts` and `trackers.test.ts` pass (264 tests). The type check passes. `pnpm bkit:text:ceiling check` passes. `pnpm bkit:lint:prose` passes with 0 errors and 3 warnings. `node dist/cli.js workflows input --workflow=debug` on a throwaway repo with a failed build writes the handover.
- **Packed tarball, not repeated after the fix:** the packed run of 29 December passed before the fix. The tarball in the consumer folder holds the earlier `workflows.js`, and this step may not pack or install. The fix changed no packaging file, so this is no gap. Repeat the packed run on the final `dist/`, because TASK 3 rebuilds it and does not ask for that run.
- **Shallow clone:** a handover whose date a shallow clone cannot know is TASK 3 in group 2, which is still open. It was not judged here. `movedHandoverDate` is a further place that dates a handover with `git log`, so TASK 3 has to cover the `build-run-{n}/` copy too.
- **Extra test:** the fix added `a build started again after a failed build gets the handover start moved aside`. It has no row of its own in the `Derived Test Matrix`; it covers the edge case "The same workflow failed and runs again".
- **Failing tests outside this group:** the fix step's log is `FAIL` only for 2 tests in `husky-pre-push.integration.test.ts`, a known failure of this machine (`docs/failures.jsonl` key `husky-pre-push-no-direnv-tests-link-claude-rm-stand-in`). They were not run again here.
- **Word ceiling:** the `workflows` ceiling rose from 59159 to 59179 with a changed `reason`. That is the approved raise, so no gap.
- **Sensitive files:** the five workflow sentences and their installed copies match the list in `build-decision-1-1.md`, and the brief's `Deviations` record the owner's acceptance (Q6 A, Q12 A). The fix changed none of them.
- **Test-first audit:** enforced, `PASS`, 0 gaps and 0 unproven tests.

## Identified Gaps Log

None

