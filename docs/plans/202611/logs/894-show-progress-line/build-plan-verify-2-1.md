Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: none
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

- Task 4 is met except for one stale sentence in the command's own help text. The build step logged it as `BLOCKED`, which does not satisfy `DONE WHEN`. The fix needs no owner choice: `status.ts` is an ordinary engine file that Task 1 already names, and the generated copies may change.
- `latestProgress` now takes the run with the newest start or step row. Its doc comment, the Edge Cases row, § Progress Lines, its installed copy, the `step-table.test.ts` row in `docs/testing.md` and the decision row `894-group-start-line-and-manager-progress-read` say so.
- Other orders of events: the old and the new choice of run were compared over all 203 tracked `status.jsonl` files, 76 of them with several runs. They chose the same run every time.
- Tests run here: `step-table.test.ts` 66, `latest-progress.test.ts` 3, `progress.integration.test.ts` 15 and `status.test.ts` 141, all passed. The group only adds tests; no existing `status progress` test changed.
- `dist/commands/workflow/latest-progress.js` matches its source by reading. No build was run here.
- The test-first audit reports `Enforced: true`, no gaps and nothing unproven.

## Identified Gaps Log

TASK 4: `.bkit/core/engine/commands/workflow/status.ts:1282` — the `status progress` summary still says "the newest finished step in the latest run", so the code does not agree with the Edge Cases row and § Progress Lines; "latest run" means the run that started last elsewhere in the engine (`.bkit/core/engine/ledgers/status.ts:1104`), which is the old rule. The same sentence stands in `.bkit/core/.bkit/cli.md:387`, `.bkit/cli.md:387` and `dist/commands/workflow/status.js:1000`. Fix: say "in the run with the newest start or finished step", then run `pnpm bkit:generate`, `pnpm build` and the upgrade command — Fixable: true
