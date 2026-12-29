Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 (`TASK GROUP 1`: Tasks 1 to 5; `TASK GROUP 2`: Tasks 6 and 7).

## Integration Gaps

2. Both are documentation seams between group 1's docs task (Task 5) and group 2's behaviour changes (Tasks 6 and 7); group 2 changed no doc (`git diff --name-only 4313f8ff0 HEAD -- docs .bkit/core/.bkit .bkit/install.md` lists only `docs/deferrals.jsonl`, `docs/capabilities.md`, the run logs and the `origin/dev` merge file `docs/security.md`).

- `docs/testing.md` § Key test files: row `:927` (`write.test.ts`) and row `:1082` (OpenCode retired keys) do not describe the four group 2 cases: the two one-line naming cases (`write.test.ts:2331`, `:2390`), the failed-write case (`opencode.integration.test.ts:1328`) and the replaced `permission.webfetch` map case (`:1353`).
- `.bkit/core/.bkit/install.md:233` (and its mirror `.bkit/install.md`, identical) and `docs/migrations.md:55` say a retired key held with another value is kept and `bkit upgrade` warns about it. After Task 7, a held value the same run replaces with the shipped value (a `permission.webfetch` map of `"allow"` rows) is neither kept nor warned about (`opencode.ts` `keptEdited`). Neither doc says that a consumer-held hook command or event key is named on one line (Task 6).

The code seams are sound: Task 6's `oneLine` folding sits in `findingLabel` and `reportRetiredSettingsEntries`, which every caller shares (`writeTier2JsonContained`, `reconcileOpencodeJson`), so OpenCode findings get the same fold. Task 7's write-then-report order in `reconcileOpencodeJson` matches `writeTier2JsonContained`, which already reports after its write (`write.ts:1092`, `:1096`). The additional-provider loop still passes `{ reportRetired: false }`, and `runUpgrade` still passes `cwd` as `projectRoot`.

## Previously Attempted

- `build-plan-verify-1-1.md` (group 1, attempt 1): `CONCERNS`, 3 gaps (missing tests for Tasks 1, 2 and 3), fixed by `build-plan-gaps-remediate-1-1-log.md`.
- `build-plan-verify-1-2.md` (group 1, attempt 2): `PASS`, Tasks 1 to 5.
- `build-plan-verify-holistic-2-1.md` (holistic, attempt 1): `CONCERNS`, 2 gaps (Task 3 absolute path, Task 5 `docs/testing.md` OpenCode row), fixed by `build-plan-gaps-remediate-holistic-2-1-log.md`.
- `build-plan-verify-holistic-2-2.md` (holistic, attempt 2): `CONCERNS`, 1 gap (Task 5 `docs/testing.md:1082` describe attribution), fixed by `build-plan-gaps-remediate-holistic-2-2-log.md`.
- `build-plan-verify-holistic-2-3.md` (holistic, attempt 3): `PASS`, Tasks 1 to 5, before challenge round 1 added group 2.
- `build-plan-verify-2-1.md` (group 2, attempt 1): `CONCERNS`, 1 gap (Task 6 raw event key), fixed by `build-plan-gaps-remediate-2-1-log.md`.
- `build-plan-verify-2-2.md` (group 2, attempt 2): `PASS`, Tasks 6 and 7.
- Files under `build-run-1/` belong to the superseded build run 1 and were not used as evidence.

## Notes

- Mode: `Holistic`, judged against `tmp/bkit-diff-985-install-settings-merge.md` and the code on `HEAD` (`206ca3965`).
- Checks run here (load 6.3 on 10 cores):
  - `pnpm exec vitest run` on `.bkit/core/engine/install/write.test.ts`, `.bkit/core/engine/install/modules/opencode.integration.test.ts` and `.bkit/core/engine/install/modules/claude.integration.test.ts`: 3 files, 246 passed.
  - `pnpm exec vitest run .bkit/core/engine/commands/install/upgrade.integration.test.ts -t "#985|#1117"`: 12 passed, 88 skipped. This covers the two-provider, five-host and hook-command cases after group 2's `reconcileOpencodeJson` and report changes.
  - `pnpm typecheck` exited 0.
  - `node dist/cli.js check` exited 0, with no `retired-settings-entry` and no `tier2-json-drift` in its output. It wrote only the gitignored `.bkit/advisories.md`.
  - `rg -n "RETIRED_OPENCODE_|pruneRetiredPermissionMap|pruneRetiredOpencodeBashEntries" .bkit/core/engine dist` found nothing. The known hit `RETIRED_SETTINGS_ENTRIES` was found 6 times each in `write.ts` and `dist/install/write.js`, so the empty result is real.
  - `dist/install/write.js` holds `oneLine(e.path)` (`:704-705`, `:727`), and `dist/install/modules/opencode.js` holds `keptEdited` (`:392`, `:401`), so `dist/` matches group 2's sources.
- Task 7 `DONE WHEN`: both deferral rows (`...-opencode-ts-423-1ece930e`, `...-write-ts-898-32d8e1ef`) have a `CLOSED` row in `docs/deferrals.jsonl`. Task 7's promotion is the manager's `decision-answer` row at `status.jsonl:496`; it accepts no gap.
- Derived Test Matrix: every row, the Task 6 and Task 7 rows included, has its test in its task's `DONE WHEN` or `TEST FIRST`, and those tests exist and pass.
- The six nested Task 3 planned tests (`write.test.ts:2164`, `upgrade.integration.test.ts:3022`) stand as recorded and go to the owner at Step 15 (manager decision). They were not asked to be renamed or un-nested.
- Test-first audit: none was supplied to this step, so Step 8 did not run.
- Decision record `build-decision-2-1.md`: the owner accepted the plan as written (Q1=A). It accepts neither gap.
- `bkit-text-ceiling.json`: unchanged on the branch. `git log 8c8b7c1c9..HEAD -- scripts/gate/bkit-text-ceiling.json` is empty, and the file exists at `scripts/gate/bkit-text-ceiling.json`.
- Hits of the deleted symbols in `docs/decisions.jsonl` and `docs/plans/**` are historical records, so they are no gap. `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-related-issues.md` was ignored. The `origin/dev` merge files (`docs/security.md`, `scripts/secrets/bkit-rotate-gh-token.sh`, and the gateguard and guardrails rows in `docs/testing.md`) are not this feature's work.
- Observation, not a gap: install.md's sentence "The install or upgrade output names each entry it removed" still holds after Task 7, because a `removed` line now prints only after the write.
- No new bug or flaky test was found, so no `docs/failures.jsonl` row was appended.

## Identified Gaps Log

Gaps: 2
INTEGRATION: Task 5 (group 1) `docs/testing.md` § Key test files rows do not describe group 2's tests (Tasks 6, 7) — row `:927` (`.bkit/core/engine/install/write.test.ts`) says nothing about a moved `bkit-*` hook command or a consumer `hooks` event key holding a line break being named on one line in the advisory and the `removed` line (`write.test.ts:2331`, `:2390`); row `:1082` (OpenCode retired keys, `reconcileOpencodeJson — retired entries reporting`) names neither `a failed opencode.json write prints no removed line and leaves the retired key in the file` (`opencode.integration.test.ts:1328`) nor `a permission.webfetch map the run replaces with the shipped value gets no is-kept warning` (`:1353`) — add those cases to the two rows — Fixable: true
INTEGRATION: Task 5 (group 1) retired-entry report docs contradict Task 7 and omit Task 6 — `.bkit/core/.bkit/install.md:233` (mirror `.bkit/install.md`) says "a retired key held with another value, is kept, and only `bkit upgrade` warns about it", and `docs/migrations.md:55` says "A retired key held with another value is kept, and `bkit upgrade` warns that it holds another value", but after Task 7 a retired key whose held value the same run replaces with the shipped value (a `permission.webfetch` map of `"allow"` rows) is neither kept nor warned about; neither doc says that a consumer-held hook command or event key is named on one line (Task 6) — add the replaced-value exception and the one-line naming to the install.md bullet and the migrations.md OpenCode row, then re-render the mirror with `pnpm tsx .bkit/core/engine/cli.ts upgrade` — Fixable: true
