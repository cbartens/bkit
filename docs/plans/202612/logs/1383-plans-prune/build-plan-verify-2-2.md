Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 4, 5, 6, 7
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

`build-plan-verify-2-1.md` (`CONCERNS`, 4 gaps). `build-plan-gaps-remediate-2-1-log.md` records all four as fixed, and this check found all four closed.

## Notes

- `plans.integration.test.ts` and `plans.test.ts` passed in this check (65 of 65), run with the `setpriv` prefix. They include the 14 planned tests and 5 new tests for the gaps of attempt 1. `tsc --noEmit` passes, and so does `oxlint` on the two changed source files.
- The test-first audit has no gaps, no unproven tests and no updated tests.
- The TASK 8 gap was already in the code at attempt 1, which missed it. It needs another run's commit during the deletions and then a failed prune commit. The newer version stays in `HEAD`, so nothing is lost for good. TASK 4 keeps its tick, because the defect belongs to the TASK 8 clause on which commit the restore reads.
- Also tried with `dist/cli.js` on throwaway repositories and correct: SIGINT to the process group and SIGTERM to the CLI between two features' deletions (committed, clean status), a `TMPDIR` that does not exist (nothing deleted), a held index lock in a linked worktree, the printed command on a path with a space and a quote, and another staged file that stays staged.
- Not a gap: a restored file can be named wrongly under `Left alone, because something else is there now`. Reproduced with a file committed with CRLF line ends before `* text=auto` was added. `notAsIn` compares `git hash-object` output, which converts the line ends first. The file itself is restored correctly.
- Not a gap: when something puts a file where a log subfolder was, the path below it is named as left alone, but no recovery command is printed. The command could not write there either.
- `dist/commands/workflow/plans.js` matches the source: both give the same code after type removal and whitespace normalisation.
- The diff changes no existing verb, the noun summary, the file header or an existing assertion. `docs/testing.md` names the new cases, and the help text describes `leftover`.
- Sensitive files: only the `prune` verb and its helpers in `plans.ts`, and `dist/`. The owner's `PLAN_REVIEW` answer in `build-decision-1-1.md` covers both.
- The recovery command was run on Linux only.

## Identified Gaps Log

TASK 8: `restore` in `.bkit/core/engine/commands/workflow/plans.ts` (called from `commitDeletions`, line 967) — it does not always read the commit the files were listed from. The verb reads `base` once before the first deletion (line 1312), but `pruneFeature` lists each feature from the `HEAD` of its own moment (line 901) and does not return that commit. When another run commits a newer version of a run file in between and the prune's commit then fails, the older version is written back and the output says `The deleted files are restored.` (reproduced with `--fid` and `--all`: `HEAD` held `newer`, the disk held `a`, `git status` showed ` M`). No test covers it — Fixable: true
