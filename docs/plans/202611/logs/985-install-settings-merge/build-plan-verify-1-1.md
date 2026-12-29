Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 4, 5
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

None. The files under `docs/plans/202611/logs/985-install-settings-merge/build-run-1/` belong to the superseded build run 1 and were not used as evidence.

## Notes

- Mode: `Group`, judged against `build-diff-1-1.md` and the brief `build-brief-1-2.md`. The brief has no `Deviations`. `build-brief-1-1.md` differs from it only in the `›` suite separator of the TEST FIRST lines.
- Checks run in this verification (load was 7.9 when they started):
  - `vitest run` over `write.test.ts`, `modules/opencode.integration.test.ts` and `modules/claude.integration.test.ts`: 3 files and 238 tests passed.
  - A verbose run of 9 named `write.test.ts` cases passed. They were the four nested Task 3 cases, `throws on an injected map-key row the list does not register`, `throws on an injected hook-command row whose command names no bkit hook file`, `does not remove a deny rule named by an injected retired list`, `a retired value held twice is named once, in the printed lines and in the advisory` and the Task 4 `reportRetiredSettingsEntries — hook-command rows` case.
  - `pnpm typecheck` exited 0.
  - `node dist/cli.js check` exited 0 and reported no `retired-settings-entry` and no `tier2-json-drift`.
  - `rg -n "RETIRED_OPENCODE_|pruneRetiredPermissionMap|pruneRetiredOpencodeBashEntries" .bkit/core/engine` found nothing. A known-hit search for `RETIRED_SETTINGS_ENTRIES` returned matches, so the empty result is real.
  - `rg -n 'Only \`permissions.allow\` entries may be listed' .bkit/core/.bkit/install.md` found nothing.
  - `dist/install/write.js`, `dist/install/modules/opencode.js` and `dist/commands/install/upgrade.js` contain the new code and no longer name the deleted symbols.
- I did not re-run `upgrade.integration.test.ts` because it takes about 240 s on a shared machine. The green report `build-tests-green-1-1.md` shows that file passing with 100 of 100 tests. That includes the Task 2 and Task 4 cases, the two nested Task 3 five-host cases and both `#1117` cases.
- Task 1 is not satisfied, but only because its contained-`opencode.json` integration test is missing. Everything else in its DONE WHEN holds.
- Task 2 is not satisfied, but only because the clean-file test is missing. The code does return before adding an advisory when it finds no retired entry (`write.ts`, `reportRetiredSettingsEntries`). The task still names that test, and the matrix row has no test.
- Task 3 is not satisfied, but only because the consumer-hook unit test is missing. The four planned Task 3 `write.test.ts` cases and the two five-host cases pass.
- Test-first audit (`Enforced: true`):
  - Six `not-green` gaps: the six Task 3 cases sit under a nested describe (`a bkit hook the template moved to another event`, `five installed hosts`), so the engine could not match their names. They are not logged as gaps. The verbose run above shows the four `write.test.ts` cases passing, and the green report shows the two five-host cases passing. The manager decided that these names stand as recorded and go to the owner at Step 15. The engine fault is already recorded as `docs/failures.jsonl` key `tests-red-nested-describe-never-matches-planned-name`.
  - `Unproven`: these same six Task 3 tests are listed `missing`, not red. They go to the owner at the end of the build. No gap.
  - Three `delete-still-referenced` gaps with `Fixable: null`, decided as no gap. I ran `git grep -l` over every remaining hit outside `dist/`. Every hit is a record, not a use: append-only ledger rows (`docs/decisions.jsonl`, including this plan's own decision rows describing the deletion, and `docs/knowledge.jsonl:197`), or plan and step-log documents under `docs/plans/**`. No code, `dist/` file or current-state doc under `docs/*.md` or `.bkit/*.md` names them.
    - This goes beyond the literal two-branch rule, whose only no-gap branch is "a different thing with the same name". I made this call because the ledgers are append-only.
    - The plan's Documentation Updates row already schedules a same-`key` `docs/knowledge.jsonl` row naming `RETIRED_SETTINGS_ENTRIES` after the build lands, as a non-runbook step.
  - The report has no `Taken over`, `Updated tests` or `Already landed` section. The existing tests the diff changed (the Claude-only filters in `retired settings list holds the 12 earlier entries…` and `no retired value is in the shipped .bkit/shared/.claude/settings.json at its path`, and the map-key lookup in `retired settings list — docs/migrations.md`) are the changes Task 1's UPDATE line plans. None of them loosens an expectation.
- Documentation Updates:
  - `docs/migrations.md`, `.bkit/core/.bkit/install.md` (re-rendered to `.bkit/install.md`) and `docs/testing.md` are done.
  - The `docs/testing.md` `claude.integration.test.ts` row is unchanged, because this group added no case to that file.
  - The six `docs/decisions.jsonl` rows exist, and `787-mergemanagedjson-cannot-retire-shipped-list-entries-accepted` has a `SUPERSEDED` row.
  - The `docs/knowledge.jsonl` row is post-landing by plan design.
- Decision record `build-decision-2-1.md`: the owner accepted the plan as written (Q1=A). It accepts no gap.
- No new bug or flaky test was found, so no `docs/failures.jsonl` row was appended.

## Identified Gaps Log

Gaps: 3
TASK 1: `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — retired permission.bash keys > a contained opencode.json still loses its retired key and keeps key order` — missing: the test the UPDATE line, DONE WHEN and Derived Test Matrix row name does not exist (`rg -n -i "contained opencode|keeps key order"` finds no such case in the engine) — Fixable: true
TASK 2: `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — retired entries reporting > a clean opencode.json records no retired-settings-entry advisory` — missing: the UPDATE line and the Derived Test Matrix row name it, and DONE WHEN requires that a clean file records none; the describe holds only the three TEST FIRST cases — Fixable: true
TASK 3: `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries > a consumer hook beside a moved bkit hook is kept and not reported` — missing: the UPDATE line, DONE WHEN ("the consumer-hook case ... pass") and the Derived Test Matrix row name it; no case with that name or behaviour exists in `write.test.ts` — Fixable: true
