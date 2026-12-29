Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 (`TASK GROUP 1`: Tasks 1 to 5; `TASK GROUP 2`: Tasks 6 and 7; `TASK GROUP 3`: Tasks 8 and 9).

## Integration Gaps

0.

- Group 3 closes the two doc seams that `build-plan-verify-holistic-2-4.md` found between Task 5 and Tasks 6 and 7:
  - `docs/testing.md:927` names both line-break cases (`write.test.ts:2331`, `:2390`) under `writeTier2JsonContained — retired settings entries`, where they sit.
  - `docs/testing.md:1082` names the failed-write case (`opencode.integration.test.ts:1328`) and the replaced `permission.webfetch` map case (`:1353`) under `reconcileOpencodeJson — retired entries reporting`.
  - `.bkit/core/.bkit/install.md:233` (byte-identical to the mirror `.bkit/install.md:233`) and `docs/migrations.md:55` state the replaced-value exception and the one-line naming.
- The code seams hold, and no file under `.bkit/core/engine` or `dist` changed since attempt 4 (`git diff --name-only 3095b5908 HEAD -- .bkit/core/engine dist` is empty):
  - `reconcileOpencodeJson` writes `.opencode/opencode.json` before it calls the shared `reportRetiredSettingsEntries` (`opencode.ts:477-504`), matching `writeTier2JsonContained` (`write.ts:1086-1096`).
  - `keptEdited` drops an edited finding whose key the merged document no longer holds (`opencode.ts:490-497`).
  - `findingLabel` and `oneLine` fold consumer-held strings for both callers.
  - `runOpencodeModule` passes `ctx.advisories` (`opencode.ts:572`).
  - The additional-provider loop passes `{ reportRetired: false }` (`upgrade.ts:828-830`).
  - `runUpgrade` passes `cwd` as `projectRoot` to `writeTier2JsonContained` (`upgrade.ts:368-377`).

## Previously Attempted

- `build-plan-verify-1-1.md` (group 1, attempt 1): `CONCERNS`, 3 missing tests (Tasks 1, 2, 3), fixed by `build-plan-gaps-remediate-1-1-log.md`; `build-plan-verify-1-2.md`: `PASS`, Tasks 1 to 5.
- `build-plan-verify-holistic-2-1.md`: `CONCERNS`, 2 gaps (Task 3 absolute path, Task 5 `docs/testing.md` OpenCode row), fixed by `build-plan-gaps-remediate-holistic-2-1-log.md`.
- `build-plan-verify-holistic-2-2.md`: `CONCERNS`, 1 gap (Task 5 describe attribution), fixed by `build-plan-gaps-remediate-holistic-2-2-log.md`.
- `build-plan-verify-holistic-2-3.md`: `PASS`, Tasks 1 to 5 (before challenge round 1 added group 2).
- `build-plan-verify-2-1.md` (group 2): `CONCERNS`, 1 gap (Task 6 raw event key), fixed by `build-plan-gaps-remediate-2-1-log.md`; `build-plan-verify-2-2.md`: `PASS`, Tasks 6 and 7.
- `build-plan-verify-holistic-2-4.md`: `CONCERNS`, 2 doc integration gaps (Task 5 docs vs Tasks 6 and 7), sent to the Fix now round of `build-decision-2-2.md` (Q2, Q3), which became group 3 (Tasks 8, 9).
- `build-plan-verify-3-1.md` (group 3): `CONCERNS`, 1 gap (Task 8 nested describe), fixed by `build-plan-gaps-remediate-3-1-log.md`; `build-plan-verify-3-2.md`: `PASS`, Tasks 8 and 9.
- Files under `build-run-1/` belong to the superseded build run 1 and were not used as evidence.

## Notes

- Mode: `Holistic`, judged against `tmp/bkit-diff-985-install-settings-merge.md` (current: it holds group 3's `install.md` text) and the code on `HEAD` (`f9ad57778`). Since attempt 4 (`3095b5908`), only docs, `.bkit/version` (the `.bkit/install.md` hash), `DETAILS.md` and `docs/capabilities.md` (one graph edge count each, regenerated) and run logs changed.
- Checks run here, each test file named, under the machine `tests` lock (load ~10 to 15 on 10 cores):
  - `pnpm exec vitest run` on `.bkit/core/engine/install/write.test.ts`, `.bkit/core/engine/install/modules/opencode.integration.test.ts` and `.bkit/core/engine/install/modules/claude.integration.test.ts`: 3 files, 246 passed.
  - `pnpm exec vitest run .bkit/core/engine/commands/install/upgrade.integration.test.ts -t "#985|#1117"`: 12 passed, 88 skipped. This covers the two-provider, five-host and hook-command cases and the `#1117` suite.
  - The first attempt at both runs gave up on the lock after 60s (exit 75) without running any test. They were re-run with a 1800s wait, and these results are from that run.
  - `node dist/cli.js check` exited 0, with no `retired-settings-entry` and no `tier2-json-drift` line.
  - `pnpm exec prettier --check` passed on `docs/testing.md`, `docs/migrations.md`, `.bkit/core/.bkit/install.md` and `.bkit/install.md`.
  - `rg -n "RETIRED_OPENCODE_|pruneRetiredPermissionMap|pruneRetiredOpencodeBashEntries" .bkit/core/engine dist` found nothing. The known hit `RETIRED_SETTINGS_ENTRIES` was found 6 times each in `write.ts` and `dist/install/write.js`, so the empty result is real.
  - `rg "Only \`permissions.allow\` entries may be listed"` over both `install.md` copies found nothing.
- Not re-run here: `pnpm typecheck`. No `.ts` file changed since `build-holistic-gate-2-4.md`, whose `types: pnpm typecheck` stage passed and which ends `[bkit:gate:changed] every stage passed`. That log is truncated (4497 of 42230 lines kept), and the dropped part was not read.
- Task 7: both deferral rows (`...-opencode-ts-423-1ece930e`, `...-write-ts-898-32d8e1ef`) have a `CLOSED` row in `docs/deferrals.jsonl`.
- Tasks 8 and 9: satisfied, as recorded under `Integration Gaps`. They are the Fix now answers to Q2 and Q3 of `build-decision-2-2.md`.
- Decision records: `build-decision-2-1.md` (Q1=A, the plan as written) and `build-decision-2-2.md` (Q2 and Q3 Fix now) accept no gap.
- Derived Test Matrix: every row has its test in its task's `DONE WHEN` or `TEST FIRST`, and those tests exist and pass. Group 3 added no row.
- Documentation Updates: every row is done.
  - `docs/migrations.md`, `.bkit/core/.bkit/install.md` and its mirror, and `docs/testing.md` are updated.
  - The `docs/decisions.jsonl` rows are present, and `787-mergemanagedjson-cannot-retire-shipped-list-entries-accepted` is `SUPERSEDED`.
  - `docs/knowledge.jsonl` holds a newer row (`:206`) for the key `changed-generated-shell-permission-rows-linger-as-consumer-rows`.
- Observability: the new lines use the `[bkit]` prefix and the existing `retired-settings-entry` id.
- Test-first audit: none was supplied to this step, so Step 8 did not run. The group 3 audit (`build-tests-green-3-2.md`) shows `Enforced: true`, `Gaps: 0`.
- The six nested Task 3 planned tests stand as recorded and go to the owner at Step 15 (manager decision, carried from earlier attempts).
- `bkit-text-ceiling.json`: unchanged on the branch (`git diff 8c8b7c1c9..HEAD -- ':(glob)**/bkit-text-ceiling.json'` is empty; the tracked file is `scripts/gate/bkit-text-ceiling.json`).
- Ignored per run facts: the `origin/dev` merge files (`docs/security.md`, `scripts/secrets/bkit-rotate-gh-token.sh`), `.bkit/friction.jsonl` rows and `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-related-issues.md`.
- No new bug or flaky test was found, so no `docs/failures.jsonl` row was appended.

## Identified Gaps Log

None

