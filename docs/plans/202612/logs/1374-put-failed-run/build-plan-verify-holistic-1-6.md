Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 13, 14, 15, 16, 17
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

7 of 7 groups in the plan (tasks 1 to 17).

## Integration Gaps

1. **TASK 17 against #849, which came in with `dev`:** Git now refuses a call that a test's stand-in for git makes in a bare repository, so a test of the local `dev` sync fails. The engine itself is right.

The merge also breaks a planned test of TASK 7. That gap is counted under its task, not here.

No clash was found between the groups:

- **Handover rules:** groups 4, 5 and 6 agree in the code, the tests and the **Inputs** text.
- **Git setting:** the calls that group 6 moved to the checkout's top folder also work with the setting of group 7.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`, `-1-2.md`, `-1-4.md` and `-1-5.md` (all `PASS`): the last one covers groups 1 to 5.
- `build-plan-verify-holistic-1-3.md` (`CONCERNS`, 1 gap): no packed run on the final `dist/`. It was closed for groups 1 to 5. The same gap is open again, because `dist/` changed afterwards.
- Group reports: the latest of each group is `PASS`, for groups 6 and 7 `build-plan-verify-6-1.md` and `build-plan-verify-7-2.md`.

## Notes

- **Result:** the engine code meets the plan. Two tests fail since the merge of `dev`, and the packed run on the present `dist/` is missing. None of the three gaps is expected to need a change to engine code.
- **Why the group 7 check missed the two tests:** it ran only the three planned tests in `branches.test.ts` and `steps.test.ts`, and three other files in full. It did not run `workflows.test.ts` or `local-dev.test.ts`.
- **What the merge brought into the four named files:**
  - `workflows.ts`: local `dev` is brought level after a handover or a close. Its only conflict among the engine sources was in the imports, and both sides were kept.
  - `branches.ts`: the sync itself moved to the new `local-dev.ts`. `inRepoFile` is still exported.
  - `ledgers.ts`: a commit from a temporary index now holds the checkout's `index.lock`. Its Git calls go through `gitRaw`, so they get the setting of TASK 17. `commit` and `update-ref` do not, as planned.
  - `worktrees.ts`: `branchTree` moved here, and some refusal texts changed.
  - No merged engine file starts Git directly outside the shared helpers.
- **TASK 7:** its row, its `blob` field, both documents and its other three tests are right. Only the named test keeps it off the `Tasks` line.
- **TASK 17:** its own `DONE WHEN` is met, as `build-plan-verify-7-2.md` found, so it stays on the `Tasks` line. The test it breaks is not part of that text.
- **TASKS 2 and 3:** satisfied as in `build-plan-verify-holistic-1-5.md`. TASK 2 has its own packed run on record, and the `DONE WHEN` of TASK 8 replaces the one of TASK 3. The missing repeat is counted once, under TASK 11.
- **TASKS 4, 5, 6 and 12:** satisfied under the rules that later tasks put in their place (TASKS 8, 12 and 15).
- **Tests run in this step:**
  - 13 workflow test files, in full: 1912 passed, 2 failed. Each failing test was repeated once on its own and failed again.
  - 17 other test files that the merge or this build touches, in full: 1785 passed. `instructions.test.ts`, `trackers.test.ts`, `package-roots.test.ts`, `telemetry.test.ts` and `close-squash.integration.test.ts` are among them.
  - The whole-build gate and code lint were not run.
- **Other checks:**
  - `tsc --noEmit` and `tsc -p tsconfig.test.json --noEmit` exit 0.
  - `node dist/cli.js check` exits 0.
  - `pnpm bkit:text:ceiling check` is ok (workflows 59120).
  - `pnpm bkit:graph:check` matches a rebuild at 0983e893c.
  - `pnpm bkit:lint:prose` has 0 errors and 3 warnings.
- **Cases run with `dist/cli.js` in throwaway repos, with a stand-in for the package manager and an empty gate script:**
  - Debug on `dev` that fails with a handover, then fails without one, then fails while the sync is blocked.
  - A ship flush from a feature worktree, then debug.
  - A failed build that is started again and then closed.
  - A log folder that holds Git's own files and a marker command. The command did not run.
  - All gave the planned result.
- **`dist/`:** not rebuilt, because this step may not build. An in-memory compile to compare it with the source did not work with the installed TypeScript. The cases above ran on `dist/`.
- **Removed names:** the five functions that TASK 8 deletes are named nowhere in `.bkit/` or `dist/`.
- **Word limit:** the `workflows` ceiling is 59120, 20 above `dev`, with a changed `reason` that names the owner decisions. This is the raise accepted in `build-decision-1-1.md` (Q1), so no gap.
- **Sensitive files:** against `dev`, each of the five workflow sources changes only the accepted sentence, and each installed copy changes one line.
- **Deferral rows:** nine findings of this build are in `docs/deferrals.jsonl`. They were read, not judged again.
- **Test-first audits:** the latest one (`build-tests-green-7-2.md`) covers group 7 only and is judged in `build-plan-verify-7-2.md`. It does not repeat the tests of the earlier groups, so it does not show the failing test of TASK 7.
- **Not recorded elsewhere:** the two failing tests have no row in `docs/failures.jsonl`, because this step writes only this report.

## Identified Gaps Log

TASK 7: `.bkit/core/engine/commands/workflow/workflows.test.ts` `the push and the flush save the failure-handover row` — this planned test, named in `DONE WHEN`, fails since the merge of `dev` (fa1829c18): 2 of 2 runs, `workflows.test.ts:4693`, `expected [ { type: 'failure-handover', …(4) } ] to deeply equal []`. Cause: `handoverVerb` now calls `syncLocalDev` after the landing (#849), so the checkout on `dev` is fast-forwarded and its `status.jsonl` holds the landed row again. The product is right: with `dist/cli.js` the row is written once, and the next input holds the handover both after a sync and after a blocked sync. Only the expectation is out of date. Fix through a takeover task: after the landing, expect the one landed row in the local log at line 4693 and in the later checks of the same checkout (from line 4696), correct the comment above them, and keep the checks that a repeated call and the same text add no second row — Fixable: true
INTEGRATION: TASK 17 and the merged #849 do not work together in one test: `.bkit/core/engine/commands/workflow/local-dev.test.ts` `two concurrent syncs in one clone end level and never move dev backwards` fails in 2 of 2 runs, line 555, `expected 'fast-forwarded' to be 'equal'`. Cause: the test's stand-in for git runs `git -C "${origin}" update-ref` in a bare repository (line 542) and inherits the `safe.bareRepository=explicit` entry that `gitCallEnv` gives to `fetch`, so Git refuses that call (exit 128) and the second landing never reaches `dev`. The product is right: the same case run on `dist/` gives the expected result when the stand-in names the repository with `--git-dir`. Fix: use `--git-dir="${origin}"` in line 542; no assertion and no engine code changes — Fixable: true
TASK 11: `dist/` — `DONE WHEN` wants one packed run that passes on the final `dist/`, and none is on record for the present one. The last recorded run (`build-plan-tasks-5-log.md`) packed 432e1b7a7, whose `dist/commands/workflow/workflows.js` has SHA-256 `7b35e46c…`; the committed file is now `86c30b95…`. Groups 6 and 7, the group 7 fix and the `dev` merge changed 23 files in `dist/` since, among them `shared/package-roots.js`, `ledgers/telemetry.js` and `install/cloud-env.js`, which `install`, `upgrade` and `check` use. No log names a later packed run, and no tarball found in the scratch folders holds the present file. Needed after the last change to `dist/`: run `npm pack --ignore-scripts`, install the tarball in an empty folder outside the repo, run `bkit install`, `bkit upgrade`, `bkit check` and there a failed build with `bkit workflows handover` and `bkit workflows input`, and record the result with the commit it was packed from. No code change is expected — Fixable: true
