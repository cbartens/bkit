Verdict: CONCERNS
Failures: 4
Fixable: true
Tasks: 5, 6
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

- All 14 planned tests of tasks 4 to 8 exist. The whole file `plans.integration.test.ts` passed in this check (22 of 22), run with the `setpriv` prefix. The test-first audit has no gaps, no unproven tests and no updated tests.
- No test covers the four logged gaps. Each was reproduced with `dist/cli.js` on a throwaway repository, except two points taken from reading the code: the sentence that `pruneFeature` discards (TASK 7), and `pruneFeature` failing on the temporary folder when called directly (TASK 4).
- The first TASK 4 gap and the TASK 8 gap are one defect. The second TASK 4 gap needs four failures in one run, so it is unlikely.
- Also tried and correct: SIGTERM sent to the CLI alone during a slow commit hook (committed, exit 143, another staged file stayed staged), and a deletion that fails part-way in one feature (all files back).
- `dist/commands/workflow/plans.js` matches the source: both give the same code after type removal and whitespace normalisation.
- The diff changes no existing verb, the noun summary, the file header or an existing assertion. The existing test helper `cli` gained a `wrapper` argument and a `stderr` field.
- Sensitive files: only the `prune` verb and its helpers in `plans.ts`, and `dist/`. The owner's `PLAN_REVIEW` answer in `build-decision-1-1.md` covers both.
- The recovery command uses `xargs -r`, which is not in POSIX. It was tried only on Linux.

## Identified Gaps Log

TASK 4: `gitOnPaths` and `restore` in `.bkit/core/engine/commands/workflow/plans.ts` (lines 709 and 774) — both create a temporary folder after the files are deleted, outside any handling. When that fails (reproduced with `TMPDIR` missing and with it read-only), the run exits 1 with only the `mkdtemp` error: every file stays deleted and uncommitted, no restore is tried and no recovery command is printed. `pruneFeature` has the same path through `restore` — Fixable: true
TASK 4: `prune --all` in `.bkit/core/engine/commands/workflow/plans.ts` — when a later feature's deletion and restore both fail, and the commit and restore of the earlier features then fail too, the error from the `withCleanup` cleanup replaces the first one. The later feature's deleted files are named nowhere and the printed command covers only the earlier features (reproduced with a fake `git` that refuses `commit`, `read-tree` and `checkout-index`, and a read-only folder in the second feature) — Fixable: true
TASK 7: `restore` in `.bkit/core/engine/commands/workflow/plans.ts` (lines 769-808) — it lists the paths it left alone only once, before the first attempt. A path that another run fills between attempts keeps its new content but is not named, and the output says `The deleted files are restored.` (reproduced). `pruneFeature` also discards the returned sentence, so paths left alone after a failed deletion are never named — Fixable: true
TASK 8: `.bkit/core/engine/commands/workflow/plans.ts` — the clause that the error prints the exact recovery command when a file cannot be restored is not met when the temporary folder cannot be created; same root cause as the first TASK 4 gap — Fixable: true
