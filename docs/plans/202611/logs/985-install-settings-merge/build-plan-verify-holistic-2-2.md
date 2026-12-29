Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

1 of 1 (the plan has one group, `TASK GROUP 1`, holding Tasks 1 to 5).

## Integration Gaps

0. The plan has one group, so there is no cross-group seam. Across its tasks, the one list and prune (Task 1), OpenCode reporting (Task 2), moved-hook reporting (Task 3) and hook-command rows (Task 4) all report through the exported `reportRetiredSettingsEntries`. `runOpencodeModule` passes `ctx.advisories`, and the additional-provider loop in `upgrade.ts` passes `{ reportRetired: false }`. `runUpgrade` now passes `cwd` as `projectRoot` to `writeTier2JsonContained`, so moved-hook findings and list findings both name a repo-relative file. The install modules (`claude.ts`, `cursor.ts`, `codex.ts`, `antigravity.ts`) pass relative destinations, so the `process.cwd()` default never applies to them. The five-host `bkit check` and `bkit upgrade` cases pass end to end.

## Previously Attempted

- `build-plan-verify-1-1.md` (group 1, attempt 1): `CONCERNS`, with 3 missing tests for Tasks 1, 2 and 3. `build-plan-gaps-remediate-1-1-log.md` added them.
- `build-plan-verify-1-2.md` (group 1, attempt 2): `PASS`, Tasks 1 to 5.
- `build-plan-verify-holistic-2-1.md` (holistic, attempt 1): `CONCERNS`, with 2 `Fixable: true` gaps. Task 3: the moved-hook line named the absolute file path. Task 5: the `docs/testing.md` OpenCode row did not name the two new cases.
- `build-plan-gaps-remediate-holistic-2-1-log.md` (commit `ac2644099`) fixed both gaps. This report checks those fixes.
- The files under `build-run-1/` belong to the superseded build run 1 and were not used as evidence.

## Notes

- Mode: `Holistic`. Judged against `tmp/bkit-diff-985-install-settings-merge.md` and the code on `HEAD` (`ac2644099`). The diff file is current: it holds the `projectRoot` change.
- Checks run in this verification (load was about 11):
  - `vitest run` over `write.test.ts`, `modules/opencode.integration.test.ts` and `modules/claude.integration.test.ts`: 3 files, 242 tests passed. That is one more than attempt 1, from the new relative-path case.
  - A verbose run of the moved-hook cases passed 5 of 5. They were the four nested Task 3 cases, the new `a real run names the moved bkit hook's file relative to the project root`, and `a consumer hook beside a moved bkit hook is kept and not reported`.
  - `vitest run upgrade.integration.test.ts -t '#985|#1117'`: 12 passed, 88 skipped. That covers the Task 2 two-provider case, both nested Task 3 five-host cases, the Task 4 hook-command case and both `#1117` cases.
  - `pnpm typecheck` exited 0.
  - `node dist/cli.js check` exited 0, printed no `retired-settings-entry` and no `tier2-json-drift`, and left `git status` unchanged.
  - `rg -n "RETIRED_OPENCODE_|pruneRetiredPermissionMap|pruneRetiredOpencodeBashEntries" .bkit/core/engine dist` found nothing. A known-hit search for `RETIRED_SETTINGS_ENTRIES` found 6 hits each in `write.ts` and `dist/install/write.js`, so the empty result is real.
  - ``rg -n 'Only `permissions.allow` entries may be listed'`` found nothing in `.bkit/core/.bkit/install.md` or `.bkit/install.md`. The known hit `RETIRED_SETTINGS_ENTRIES` is found once in each. The merge-rules bullet is the same in the source and the mirror.
  - `dist/install/write.js` and `dist/commands/install/upgrade.js` hold the `projectRoot` parameter and the `cwd` argument.
- Holistic fix 1, the moved-hook file path (Task 3): fixed.
  - A scratch consumer under the repo `tmp/` was used (`install --antigravity`, a `bkit-rules.cjs` command seeded under `PreToolUse` beside `node scripts/consumer-audit.cjs`, then `check`, then `upgrade --auto-apply`). `check` named `.agents/plugins/bkit/hooks.json` in the `retired-settings-entry` advisory. `upgrade` printed `[bkit] .agents/plugins/bkit/hooks.json: removed ... from hooks.PreToolUse, a hook bkit now runs under SessionStart.`, with the relative path. The consumer hook stayed. The scratch directory was removed afterwards.
  - `docs/failures.jsonl` key `retired-moved-hook-line-names-absolute-path-in-upgrade` has a newer `CLOSED` row with the same key.
- Holistic fix 2, the `docs/testing.md` OpenCode row (Task 5): both cases are now named. The new text puts the clean-file case in the wrong describe, which is logged as the one remaining Task 5 gap. Task 5's `DONE WHEN` is otherwise met.
- Plan checkboxes: Tasks 1, 2, 4 and 5 are `[x]`, and Task 3 is `[ ]`. Task 3 is judged satisfied from the codebase: every `DONE WHEN` item passes in this run, and the holistic-1 gap is fixed. Its box stays unticked because the six nested Task 3 tests never matched their planned names in the tests step. They stand as recorded and go to the owner at Step 15 (manager decision; not asked to be renamed or un-nested). The engine fault is recorded as `docs/failures.jsonl` key `tests-red-nested-describe-never-matches-planned-name`.
- Test-first audit: none was supplied to this step, so Step 8 did not run.
- Hits of the deleted symbols in `docs/decisions.jsonl` and `docs/plans/**` are historical records, so they are no gap (manager ruling). The superseded `docs/knowledge.jsonl:197` row has a newer row for the same key. `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-related-issues.md` was ignored, as instructed.
- Derived Test Matrix: every row has its test, and each test is named in or covered by its task's `DONE WHEN`.
- Documentation Updates: `docs/migrations.md`, `.bkit/core/.bkit/install.md` and its mirror, `docs/decisions.jsonl` and `docs/knowledge.jsonl` are done. `docs/testing.md` is done apart from the Task 5 gap.
- Observability: the new lines use the `[bkit]` prefix and the existing `retired-settings-entry` id.
- Decision record `build-decision-2-1.md`: the owner accepted the plan as written (Q1=A). It accepts no gap.
- No `bkit-text-ceiling.json` change is in the diff.
- No new bug or flaky test was found, so no `docs/failures.jsonl` row was appended.

## Identified Gaps Log

Gaps: 1
TASK 5: `docs/testing.md:1082` § OpenCode host test coverage — the `OpenCode retired keys` row added by the holistic fix says both `a contained opencode.json still loses its retired key and keeps key order` and `a clean opencode.json records no retired-settings-entry advisory` sit "(in `reconcileOpencodeJson — retired permission.bash keys`)", but the clean-file case is in `reconcileOpencodeJson — retired entries reporting` (`.bkit/core/engine/install/modules/opencode.integration.test.ts:1297`, describe at `:1247`); only the contained-file case is in `retired permission.bash keys` (`:1000`, describe at `:963`). Fix: attribute each case to its own describe in that row — Fixable: true
