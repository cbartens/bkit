Verdict: PASS
Failures: 0
Fixable: false
Tasks: 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Result:** Task 5 is satisfied. In `counters.ts`, two ungated rounds with the same failing names now go through `loopTrend`, which compares their `failures` counts.
- **Built code, called directly:** `loopProgress` from `dist/commands/workflow/counters.js` gave the same results on `build-run-tests` and `debug-run-tests`. Each case repeats the same failing names.
  - `3 → 1` with changed code: `closing`, `try-again`, and "The count fell since the previous round (3 → 1), and the code changed."
  - `3 → 3` with changed code: `stuck`, `stop`.
  - `3 → 1` with no changed code: `stuck`, `stop`.
  - `1 → 3` with changed code: `worse`, `stop`. Before this change the same-name branch returned `stuck`. `DONE WHEN` does not name this case, and judging by the two counts gives this result.
  - `? → 1`: `unknown`, null. `loopTrend` makes the missing-count check that the diff removed from `compare`.
  - Cut lists, `300 → 150` and `150 → 100`: `unknown`, null.
- **Removed `trendLine` branch:** it is unreachable now, because a fallen count with changed code always reads `closing` or `unknown` here. "No failing test from the previous round now passes" remains only for rounds where new tests failed.
- **Tests run here, one file at a time through `pnpm bkit:test:file`, all exit 0 on the first run:** `counters.test.ts` 140, `progress.integration.test.ts` 13, `loops.test.ts` 35, `decisions.test.ts` 368.
- **Checks run here, all exit 0:** lint of `counters.ts` and `counters.test.ts`, the text ceiling check and `node dist/cli.js check`. The last one also rewrote the gitignored `.bkit/advisories.md`.
- **Not run here:** `pnpm build`, `pnpm typecheck`, `pnpm bkit:generate` and any gate. The tasks log lists the first three as run. The `dist/` diff was read and matches its source.
- **Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven, and no taken-over, updated or already-landed tests. The planned test was red before the code and passes now.
- **Docs:** the **Loop question** line in `.bkit/core/.bkit/workflows.md` and the `counters.test.ts` row in `docs/testing.md` state the new rule. `.bkit/workflows.md` carries the same line, and its hash matches `.bkit/version`.
- **Sensitive files:** `build-decision-1-1.md` records the owner's `Accept` (`Q2 A`) for the files this task edits. Decision `1206-builds-may-add-fix-tasks-within-limits` lets the build add fix tasks in those files. `bkit-text-ceiling.json` is unchanged in this group.
- **Decision row narrower than the code, not a gap:** `1013-loop-progress-compares-previous-round-failed-tests` describes the count fallback for unchanged failing names only for gated loops. The code now applies it to ungated loops too.
- **Still open, outside Task 5:** the `LOW` finding that `trendLine` blames the cut list when the latest round names no test. It is in `docs/failures.jsonl` and `docs/deferrals.jsonl`.

## Identified Gaps Log

None

