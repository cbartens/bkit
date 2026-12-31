Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

8 of 8 groups in the plan (18 of 18 tasks).

## Integration Gaps

1 integration gap, in a document only:

- **Group 8 with groups 1 and 4:** `docs/observability.md` § Local dev sync lines lists the text of every `local dev sync` warning. Task 16 added one for an unstaged deletion, and the list lacks it. The general search pattern `local dev sync` still finds the line. Fix: add the text to the list.

What was checked between the groups, with no gap:

- **Sync core and its callers (groups 1, 3, 4 and 8 with 2 and 5):** `sync-dev`, `land`, `pushBranch`, `shipClose`, the build / debug close, `handover`, `roadmap mirror` and `runs dispatch` all await the one `syncLocalDev` and emit its object as `localDev`. Only standalone `sync-dev` turns a failed fetch or install into an exit code.
- **Bounded install and the ship close (group 8 with 5 and 6):** the ship comment is posted before the sync, the sync runs even when posting throws, and `finalReturn` still carries the line before `## Suggested Replies`. `bkit-ship.md` reads only fields that are still printed.
- **Own commits and the sync (groups 7 and 8 with 1):** both use `holdStopSignals` from `ledgers.ts`. `local-dev.ts` imports it without closing an import cycle. While a commit holds `index.lock`, a sync is refused and reports `blocked`.
- **Engine output and workflows (group 5 with 6 and 7):** design, plan, debug, build and ship read `localDev.line`, the field the verbs emit. A debug run in place on `dev` reports once.
- **Ship's retired step (group 6 with 5):** the step table, the resume mapping, `status-holes.ts`, `bkit-ship.md`, the catalogs and the installed copies agree on 11 steps.

## Previously Attempted

`build-plan-verify-holistic-1-1.md` (`PASS`, 7 groups, 15 tasks), before Task Group 8 was added. The last report of every group is `PASS`: `build-plan-verify-1-1.md`, `2-1`, `3-1`, `4-1`, `5-2`, `6-3`, `7-3` and `8-4`.

## Notes

All 18 tasks meet their `DONE WHEN`. The gap is in the plan's documentation work, not in a task's `DONE WHEN`.

**Diff read:** the supplied diff has partial diff coverage and also holds other work. The feature was read per file with `git diff 457767e23 HEAD -- . ':!docs/plans' ':!dist'`: the engine sources, workflows and changed docs. Test files were checked by title, by pattern and by running them, not read in full. Installed copies were checked with `bkit check`.

**Checks run here, all exit 0:**

- `vitest run`, two files at a time: every test file the feature changed or added, plus the four files in `render`, every other test file directly in `audits/workflows`, and `instructions-coverage`, `instructions`, `instructions-sources`, `cli-doc`, `ledger-integrity` and `timeouts`. No failure, 13 skipped.
- All 81 `TEST FIRST` entries were found by title. The feature's test diff adds no `skip`, `todo` or `only`.
- The six parts of `bkit:gate:static`, each on its own, `bkit-check-dist.mjs --ref=HEAD`, `bkit-text-ceiling.mjs check`, `bkit check`, and the read-only runs of `instructions.ts` and `cli-doc.ts`.
- The `DONE WHEN` text searches find no leftover. The deferral is `CLOSED`, and both decisions show `SUPERSEDED`.

**Not run here:**

- The full test suite.
- `pnpm build`, `pnpm instructions:sync` and `pnpm cli:sync`, because they write.
- The deliberate breaks of Tasks 13 and 18, which rest on the execution log and the group reports, and the install measurements with a real `pnpm`, which rest on `build-plan-verify-8-4.md`.
- A trial of `sync-dev` in a scratch clone: the guard refused the command because its setup held a `git push`, and it was not repeated.
- Manual Verification Steps 1 to 4: not run, because they are the manager's, on the owner's computer.

**LOW, no gap:** `workflows handover --question --post` on `dev` writes the tracker labels after the sync, so an install of up to 5 minutes delays them, and a host that stops the command in that time loses them. The comment is already posted by then. The order is the one the plan asks for. Read from code, not reproduced, and no ledger row covers it.

**To do before landing:** remove the four added lines in `.husky/pre-push`, as the first holistic report says.

**Accepted or left as instructed:**

- Protected edits follow `build-decision-1-1.md` (`PLAN_REVIEW`, owner answer "Q36 A"). Of the listed files, Group 8 changed only rebuilt ones (`dist/`, `.bkit/version`, an installed copy).
- `bkit-text-ceiling.json`: `workflows` lowered from 59159 to 59156, no gap.
- The "12 steps" comments in `.husky/pre-push` and its template, and `docs/capabilities.md`.
- The rows in `docs/deferrals.jsonl` whose key starts with `849-`. They include the four LOW findings of the build challenge that Group 8 did not take, and the limits of the install bound.

**Test-first audit:** no holistic audit report was supplied. The last group 8 audit has `Enforced: true`, 0 gaps and 0 unproven. This report wrote no ledger row.

## Identified Gaps Log

INTEGRATION: the documentation of the sync log lines (Tasks 2 and 13) was not brought level with Task 16 of group 8 — `docs/observability.md` § Local dev sync lines lists every `local dev sync` warning by its text but lacks `warning: local dev sync: an unstaged deletion of a file the update changes is kept: {files}`, which `bringLevel` in `.bkit/core/engine/commands/workflow/local-dev.ts` now logs — Fixable: true
