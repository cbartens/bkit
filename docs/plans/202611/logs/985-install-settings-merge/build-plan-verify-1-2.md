Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5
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

- `build-plan-verify-1-1.md` (attempt 1): `CONCERNS`, with 3 `Fixable: true` gaps. Tasks 1, 2 and 3 each lacked one planned test: the contained `opencode.json` case, the clean `opencode.json` case and the consumer-hook case.
- `build-plan-gaps-remediate-1-1-log.md` added all three tests. It also appended a same-`key` `docs/knowledge.jsonl` row and reported that the group gate passed.
- The files under `build-run-1/` belong to the superseded build run 1 and were not used as evidence.

## Notes

- Mode: `Group`, judged against `build-diff-1-2.md` and the brief `build-brief-1-2.md`. The brief has no `Deviations`. `build-brief-1-1.md` differs from it only in the `›` suite separator.
- Checks run in this verification (load was about 17 to 19):
  - `vitest run` over `write.test.ts`, `modules/opencode.integration.test.ts` and `modules/claude.integration.test.ts`: 3 files and 241 tests passed.
  - A verbose run lists every Task 1 to 4 case these three files hold as passed. That includes the three cases attempt 1 found missing, the four nested Task 3 cases, `does not remove a deny rule named by an injected retired list`, `a retired value held twice is named once, in the printed lines and in the advisory`, `runClaudeModule dry run reports retired settings entries` and `every entry on the retired settings list has a docs/migrations.md row naming its source tags`.
  - `pnpm typecheck` exited 0.
  - `node dist/cli.js check` exited 0, printed no `retired-settings-entry` and no `tier2-json-drift`, and changed no tracked file.
  - `rg -n "RETIRED_OPENCODE_|pruneRetiredPermissionMap|pruneRetiredOpencodeBashEntries" .bkit/core/engine dist` found nothing. A known-hit search for `RETIRED_SETTINGS_ENTRIES` in the same paths returned matches, so the empty result is real.
  - `rg -n 'Only \`permissions.allow\` entries may be listed' .bkit/core/.bkit/install.md` found nothing. A known-hit search for `RETIRED_SETTINGS_ENTRIES` in the same file returned 1 match.
  - The three `dist/` files and `.bkit/install.md` were last changed in the same commit as their sources (`87eec483e`). The remediation commit `722f0a61b` changed no engine source.
- `upgrade.integration.test.ts` was not re-run here, because it takes about 318 s on a loaded shared machine. `build-tests-green-1-2.md` ran it at 11:55, after the remediation commit (11:48), and it passed 100 of 100 tests. Those include the Task 2 two-provider case, the two nested Task 3 five-host cases, the Task 4 hook-command case and both `#1117` cases.
- Test-first audit (`Enforced: true`):
  - Six `not-green` gaps and six `Unproven` entries, all for the same six Task 3 tests. They sit under nested describes (`write.test.ts:2164`, `upgrade.integration.test.ts:3022`), so the engine cannot match their names. The manager decided that these names stand as recorded and go to the owner at Step 15, so they are not logged as gaps. All six pass: four in this run and two in the green report. The engine fault is recorded as `docs/failures.jsonl` key `tests-red-nested-describe-never-matches-planned-name`.
  - Three `delete-still-referenced` gaps with `Fixable: null`, decided as no gap under the manager's ruling (Decision order step 3). Outside `docs/plans/**`, `git grep -l` finds the deleted names only in `docs/decisions.jsonl` and `docs/knowledge.jsonl`. The `docs/decisions.jsonl` hits are historical records.
    - The only `docs/knowledge.jsonl` hit is the older row at line 197.
    - The latest row for key `changed-generated-shell-permission-rows-linger-as-consumer-rows` (line 206, `ACTIVE`) names `RETIRED_SETTINGS_ENTRIES` and its three row kinds, and names none of the deleted symbols.
    - No code, `dist/` file or current-state doc names them.
  - The report has no `Taken over`, `Updated tests` or `Already landed` section. The remediation's changes to existing tests (`CLAUDE_NON_ASK_ENTRIES` and the `migrationsRowFor` helper) are refactors with unchanged assertions, so nothing was loosened.
- Derived Test Matrix: every row has its test, and each test is named or covered in its task's `DONE WHEN`.
- Documentation Updates:
  - `docs/migrations.md`, `.bkit/core/.bkit/install.md` (mirrored to `.bkit/install.md`) and `docs/testing.md` are done.
  - The six `985-*` rows are in `docs/decisions.jsonl`, and `787-mergemanagedjson-cannot-retire-shipped-list-entries-accepted` is `SUPERSEDED`.
  - The knowledge row is done (line 206).
  - Advisory only: the `docs/testing.md` § OpenCode host test coverage row does not name the clean-file case or the contained-file case. No `DONE WHEN` requires this.
- Decision record `build-decision-2-1.md`: the owner accepted the plan as written (Q1=A). It accepts no gap.
- Discovered bug, outside this group's scope: `bkit upgrade` names a moved `bkit-*` hook with the absolute file path, because `writeTier2JsonContained` uses `file: dstPath` and `runUpgrade` passes `path.join(cwd, relPath)`. Retired list entries in the same run are named by their relative file. This is output only, and no `DONE WHEN` names the path form. It is recorded as `docs/failures.jsonl` key `retired-moved-hook-line-names-absolute-path-in-upgrade` (LOW, OPEN).

## Identified Gaps Log

None
