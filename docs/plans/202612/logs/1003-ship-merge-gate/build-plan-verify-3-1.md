Verdict: PASS
Failures: 0
Fixable: false
Tasks: 7
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Summary:** Task 7 is done. Step 10 sub-step 2 now fails a merge result only on a missing `next`, `verdict` or `failures`, and holds the sub-step 1 fields only when they are printed and not null.
- **A merged PR reaches Step 11:** `mergePr` (`prs.ts`) prints `verdict` and `failures` on every result it returns. `mergeRoute` returns `next: "merged"` for `state` = `MERGED` before it reads the status file, so a counting error cannot remove it. Sub-step 4 then routes `merged` to Step 11.
- **No route changed:** The exit-code list, the exit 80 arm, the `**Else**` arm and sub-step 4 are untouched. When the attempts cannot be counted, `shipMergeRoute` prints no `next`, and the line still sends that to the **Failure Path**. An exit 5 that prints nothing (unreadable PR) also lacks all three fields and goes there. `reason` and `state` left the must-be-present list, but `prs merge --ship-retry` prints both on every result that has the other three.
- **`nextArms` and `bulletArms`:** The existing tests check the same as before. The moved body is identical line for line, `nextArms` passes the same pattern, and the test file's diff removes no line.
- **New test:** It was red on the old line for the planned reason and is green now. Small blind spot, no gap: it would not notice `reason` or `state` being added to the must-be-present list. `DONE WHEN` names the three fields and the line lists exactly those.
- **Mirrors:** The new line appears once in each of the source, `.bkit/instructions.md`, the snapshot and the five host copies. The old wording is gone outside `docs/plans`.
- **Checks run:** `bkit:text:ceiling check` passes with `workflows` 58851, and the group changes no `bkit-text-ceiling.json`. `bkit check` reports `0 write(s) would occur`. The report-only run of `instructions.ts` lists nothing to change.
- **Tests run by file name, all passing:** `ship-invariants.test.ts` (84), `ci-dispatch-gate-alignment.test.ts` (38), `counter-prose-audit.test.ts` (84), `owner-wait-rows.test.ts` (29), `workflow-shape.test.ts` (450), `render/trackers.test.ts` (110), `tools/instructions.test.ts` (154) and `prs.test.ts` (124).
- **Test-first audit:** `Enforced: true`, `Gaps: 0`, `Unproven: 0`, with no taken-over, updated or already-landed tests.
- **Sensitive files:** The Step 10 line, its `.bkit/instructions.md` copy, the host copies and the snapshot are within the owner's `Accept` in `build-decision-1-2.md`. That approval describes `ship-invariants.test.ts` only as moving old assertions. The change here adds one test and a helper and loosens nothing, so I logged no gap.
- **Not run here:** `pnpm bkit:gate:static-unit-integration`, which the orchestrator runs at Step 12. The full `bkit:generate` run is as reported by the orchestrator.

## Identified Gaps Log

None
