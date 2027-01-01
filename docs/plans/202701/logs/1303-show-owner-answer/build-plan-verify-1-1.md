Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4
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

None

## Notes

- **Checks run:** `pnpm bkit:test:file` on `plans.test.ts`, `decisions.test.ts`, `workflows.integration.test.ts` and `workflow-shape.test.ts` passed: 4 files, 882 tests. `node dist/cli.js check` exited 0 with advisories and setup tips only. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exited 0 and reported nothing.
- **Task 1:** In a scratch repo whose path holds a space, the built `plans unreviewed --json` printed the quoted absolute path with `--by=owner` first. That line, run by `/bin/sh -c` with no `bkit` on `PATH`, reached the pinned bkit. It then exited 6, because the hand-written scratch decision file had a badly formed `Recommended:` line, so this run does not show a recorded answer. The integration test that applies the parsed command (`argv`) passes. From this worktree the command names the main checkout's bkit.
- **Task 1, comment:** The review line is the pointer only. The summary of this plan still contains the words `decisions apply`, because the summary quotes the plan's own Narrative and Success Criteria. It holds no decision file path and no absolute local path in the part read.
- **Task 2:** Searches of the named files for `bkit decisions apply --by=owner`, "Write your host" and `` `host` `` found nothing, and the control search for `Owner command:` hit all five prompts. `workflow-shape.test.ts` is unchanged. The remaining repo hits for the old form are guard and permission fixtures, `describe` titles and a test comment; the plan does not list them for change.
- **Task 3:** All three messages say `--by=owner` goes first. One `Owner command:` is printed for `codex`, `claude`, an unknown host and no `host` file. `OWNER_FORM_HOSTS`, `codexForm` and the `host` read are gone.
- **Task 4:** The `dist/` diff, read against the source diff, carries the same changes. It was not rebuilt here, because this step may not build. `DETAILS.md` and `docs/capabilities.md` changed only in generated symbol counts and one graph edge.
- **Unplanned test edits:** Four more tests changed because they asserted the old comment path or a bare `bkit`. They now assert the pointer line and that no path appears, or an absolute program path. This follows from the planned behaviour, so it is no loosening.
- **Sensitive files:** `build-decision-1-1.md` records a manager `Accept` whose `approvedSensitive` lists each sensitive file this group changed (assumed, not the owner's acceptance). The comment edit in `.bkit/core/engine/ledgers/telemetry.ts` is not on that list, but the accepted question names it and its built copy is listed. Only a comment changed there.
- **Side effect of this check:** Three read-only CLI calls (`decisions answers`, `plans unreviewed`, `plans summary`) each appended one `engine-call` row to this run's `status.jsonl`. They were left in place because the ledger is append-only.

## Identified Gaps Log

None

