Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 2, 4
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

1 of 1 (the plan has one group, `TASK GROUP 1`, holding Tasks 1 to 5).

## Integration Gaps

0. The plan has one group, so there is no cross-group seam. Across its tasks the pieces fit: the one list and prune (Task 1), OpenCode reporting (Task 2), moved-hook reporting (Task 3) and hook-command rows (Task 4) all report through the exported `reportRetiredSettingsEntries`; `runOpencodeModule` passes `ctx.advisories`; the additional-provider loop in `upgrade.ts` passes `{ reportRetired: false }`; and the five-host `bkit check` and `bkit upgrade` cases pass end to end. The absolute-path mismatch between `runUpgrade` (`absolutePath`) and the moved-hook finding (`file: dstPath`) is logged as a Task 3 gap, as the manager directed, not as an integration gap.

## Previously Attempted

- This is the first holistic attempt of build run 2. The holistic reports under `build-run-1/` belong to the superseded run 1 and were not used as evidence.
- `build-plan-verify-1-1.md` (group 1, attempt 1): `CONCERNS`, 3 `Fixable: true` gaps (missing tests for Tasks 1, 2 and 3).
- `build-plan-gaps-remediate-1-1-log.md`: added the three tests and the same-`key` knowledge row; the group gate passed.
- `build-plan-verify-1-2.md` (group 1, attempt 2): `PASS`, Tasks 1 to 5. It recorded the absolute-path output as `docs/failures.jsonl` key `retired-moved-hook-line-names-absolute-path-in-upgrade` (still `OPEN`), and noted the `docs/testing.md` OpenCode coverage row as advisory only.

## Notes

- Mode: `Holistic`, judged against `tmp/bkit-diff-985-install-settings-merge.md` and the code on `HEAD` (`b05fd7202`). No engine, `dist/` or doc file under review changed after `722f0a61b`.
- Checks run in this verification (load fell from 27.8 to about 9 before the tests ran):
  - `vitest run` over `write.test.ts`, `modules/opencode.integration.test.ts` and `modules/claude.integration.test.ts`: 3 files, 241 tests passed.
  - `vitest run upgrade.integration.test.ts -t '#985|#1117'`: 12 passed, 88 skipped. That covers the Task 2 two-provider case, both nested Task 3 five-host cases, the Task 4 hook-command case and the `#1117` suite. `build-tests-green-1-2.md` shows the whole file passing (100 of 100) after the last code change.
  - `pnpm typecheck` exited 0.
  - `node dist/cli.js check` exited 0, printed no `retired-settings-entry` and no `tier2-json-drift`, and left `git status` unchanged.
  - `rg -n "RETIRED_OPENCODE_|pruneRetiredPermissionMap|pruneRetiredOpencodeBashEntries" .bkit/core/engine dist` found nothing. A known-hit search for `RETIRED_SETTINGS_ENTRIES` found 6 hits each in `write.ts` and `dist/install/write.js`, so the empty result is real.
  - ``rg -n 'Only `permissions.allow` entries may be listed'`` found nothing in `.bkit/core/.bkit/install.md` or `.bkit/install.md`. The merge-rules bullet is the same in the source and the mirror.
  - A scratch-consumer reproduction (`install --antigravity`, a moved `bkit-rules.cjs` seeded under `PreToolUse`, then `upgrade --auto-apply`) printed the moved-hook `removed` line with the absolute file path. This is the Task 3 gap.
- Task 3 gap: the manager's message put this gap under "the task that added the hook-command reporting". The faulty line is the moved-hook finding that Task 3 added (`for (const m of moved) found.retired.push({ file: dstPath, ... })` in `writeTier2JsonContained`). The Task 4 hook-command rows use the relative `entry.file`, so I logged the gap under Task 3. Task 3's `DONE WHEN` is otherwise met.
- Task 5 gap: judged under `.agents/rules.md` § Keep current, as the manager asked. The `write.test.ts`, `claude.integration.test.ts` (unchanged, because no case was added there) and `upgrade.integration.test.ts` rows in § Key test files are current. Task 5's `DONE WHEN` is otherwise met.
- Plan checkboxes: Tasks 1 and 3 are `[ ]` and Tasks 2, 4 and 5 are `[x]`. I judged every task from the codebase. Tasks 1, 2 and 4 meet their `DONE WHEN` with no open gap.
- Test-first audit: none was supplied to this step, so Step 8 did not run. Earlier context for the record: `build-tests-green-1-2.md` lists the six nested Task 3 tests as `not-green` / `Unproven`. They stand as recorded and go to the owner at Step 15 (manager decision; not asked to be renamed or un-nested). All six pass in this run.
- Deleted-symbol hits in `docs/decisions.jsonl` and `docs/plans/**` are historical records, so they are no gap (manager ruling). The superseded `docs/knowledge.jsonl:197` row has a newer row for the same key. I ignored `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-related-issues.md`, as instructed.
- Derived Test Matrix: every row has its test, and each test is named in or covered by its task's `DONE WHEN`.
- Documentation Updates: `docs/migrations.md` (all three rows, the hook-command shape included), `.bkit/core/.bkit/install.md` and its mirror, `docs/decisions.jsonl` and `docs/knowledge.jsonl` are done. `docs/testing.md` is done apart from the Task 5 gap.
- Observability: the new lines use the `[bkit]` prefix and the existing `retired-settings-entry` id.
- Decision record `build-decision-2-1.md`: the owner accepted the plan as written (Q1=A). It accepts no gap.
- No new bug or flaky test was found. The absolute-path bug already has an `OPEN` `docs/failures.jsonl` row, so no row was appended.

## Identified Gaps Log

Gaps: 2
TASK 3: `.bkit/core/engine/install/write.ts` `writeTier2JsonContained` — moved-hook output names the absolute file path: the moved-hook finding is built with `file: dstPath`, and `runUpgrade` passes `absolutePath` (`.bkit/core/engine/commands/install/upgrade.ts:368-370`), so `bkit upgrade` prints `[bkit] /abs/path/.agents/plugins/bkit/hooks.json: removed ... from hooks.PreToolUse` (reproduced with `node dist/cli.js upgrade --auto-apply` in a scratch consumer), while every list finding prints its repo-relative `entry.file`; the absolute path also leaks the consumer's checkout path into committed and posted logs. Fix: name the file relative to the project root in the moved-hook finding, and add or extend a test (such as the five-host upgrade case or `a real run names the moved bkit hook, its old event and every event the template runs it under`) that asserts the relative form; then close `docs/failures.jsonl` key `retired-moved-hook-line-names-absolute-path-in-upgrade` with the same key and status fixed (manager ruling, Decision order step 1) — Fixable: true
TASK 5: `docs/testing.md` § OpenCode host test coverage — the `OpenCode retired keys` row does not name the two new `.bkit/core/engine/install/modules/opencode.integration.test.ts` cases `a contained opencode.json still loses its retired key and keeps key order` (in `reconcileOpencodeJson — retired permission.bash keys`) and `a clean opencode.json records no retired-settings-entry advisory`; Task 5's UPDATE line and the `docs/testing.md` Documentation Updates row require the coverage table to name the new cases, and `.agents/rules.md` § Keep current makes the drift a regression. Fix: extend that row to name both cases — Fixable: true
