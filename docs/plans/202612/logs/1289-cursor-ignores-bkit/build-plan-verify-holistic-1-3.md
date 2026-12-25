Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 (the plan has 2 groups).

## Integration Gaps

0. The groups still work together at HEAD `92135caba`:

- `CURSOR_HOOK_EVENTS` (21 events) lives in `.bkit/core/engine/install/manifest.ts`. Task 3's detector `detectCursorHooksUnknownEvent` in `checks/before/files.ts` imports it from there, so the checks/before → install/modules one-way import rule holds. `install/modules/cursor.ts` re-exports the list.
- The shipped template key `sessionEnd` (Task 1) is on the list. Task 2's hook-command row is scoped to the path `hooks.sessionStop`, so the same echo command under `sessionEnd` is not pruned.
- After Task 2's prune, the upgraded file holds no unknown key, so Task 3's advisory stays quiet. A consumer entry under `sessionStop` keeps the key, and Task 3 then reports it, as the Edge Cases table asks.
- `dist/` carries all three code changes (`dist/install/manifest.js:309`, `dist/install/modules/cursor.js:9`, `dist/install/write.js:542`, `dist/checks/before/files.js:6`, `dist/checks/before/index.js:14`).
- The Task 6 deferral row agrees with Cursor's `not run` / `refuse` row in `.bkit/core/.bkit/providers.md` and with the unchanged `ownerPromptGap` in `.bkit/core/hooks/guardrails-tiers.js`.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: PASS, 0 gaps, Tasks 1-6.
- `build-plan-verify-holistic-1-2.md`: PASS, 0 gaps, Tasks 1-6, at HEAD `673dc27b6` after the dev merge `8305df51f`.
- `build-plan-gaps-remediate-holistic-1-1-log.md`: FAIL, Fixed 0. Both lines are BLOCKED on the holistic gate (tests-lock hold limit, exit 124, and lock waits, exit 81). It made no source change.
- `manager-diagnose-1.md`: CONCERNS, with no code defect in this branch. The gate's red cases are `spawnSync git ETIMEDOUT` timeouts under machine load. Its 2026-12-25 addendum reran `check.integration.test.ts` alone: 43 of 43 passed.
- Group attempts: `build-plan-verify-1-1.md` (CONCERNS, 5 gaps), `build-plan-verify-1-2.md` (CONCERNS, 1 gap, which Task 6 closed), `build-plan-verify-2-1.md` (PASS).

## Notes

- Since holistic attempt 2 (`0e3edb559`), the branch gained only records: `git diff --stat 0e3edb559 HEAD` touches only `build-holistic-gate-1-2.md`, `manager-diagnose-1.md` and `status.jsonl` in this run's log folder. No task file changed.
- Task 1 satisfied. `.bkit/shared/.cursor/hooks.json` and `.cursor/hooks.json` both hold `sessionStart`, `sessionEnd`, `beforeShellExecution`, `preToolUse` and `preCompact`. `git grep -n sessionStop -- .bkit/shared .bkit/core/engine` prints only the generic merge data (`write.test.ts:1209`, `:1326`) and the Task 2 and 3 code and tests.
- Task 2 satisfied. There is one string `hook: true` row at `write.ts:661-667`, and the emptied-key drop is in `pruneRetiredSettingsEntries`. There is no object value and no deep equality. `docs/migrations.md:57` has the row. The one-line upgrade output is proven by `prints one retired-entry line for the Cursor sessionStop entry`.
- Task 3 satisfied. `runPreflight` calls `detectCursorHooksUnknownEvent` after the JSON drift loop, and the allow-list comment names `CURSOR_HOOK_EVENTS`. The documented-key fixture includes `afterFileEdit` and raises no advisory.
- Task 4 satisfied:
  - The scratch consumers `/private/tmp/claude-501/s/146131903725/scratchpad/dogfood-fresh` and `/private/tmp/claude-501/s/146131903725/scratchpad/dogfood-upgraded` still hold only documented keys in `.cursor/hooks.json`.
  - `git grep -n -i "runs no bkit hook\|sessionStop" -- .bkit/core/.bkit` prints only `install.md:234`. That is the retired-list sentence Task 4's own UPDATE requires, and it makes no Cursor claim.
  - The latest row of deferral `1198-cursor-hooks-sessionstop-event-unknown` (line 883) is CLOSED.
  - Carried caveat: the upgraded scratch file predates the remediation rewrite of the Task 2 prune. The current code is proven on the same `da97be38` fixture by the `core.integration.test.ts` tests.
  - Observation, not a gap: the `Network`, `Secret files` and `Shell-as-edit-channel` rows in `.bkit/core/.bkit/providers.md` § Guardrails still say "except Cursor (gaps above)" or "Not on Cursor (gaps above)". The gap list above them now names only the Grok Build (Cursor CLI) gap, so those pointers still resolve to a real Cursor gap. They do not say Cursor loads no hook, and the Task 4 `DONE WHEN` grep does not match them.
- Tasks 5 and 6 satisfied:
  - `grep -c "719-live-checks" docs/deferrals.jsonl` gives 1, the row `1289-live-cursor-checks-deferred-to-owner-use`. Its `references` name `1289`, `719-live-checks-deferred-to-owner-use`, the Q126 comment and `Q126`, its `reason` is `hard-blocked`, and its `description` names the blocker (a person at Cursor's approval card).
  - `git diff --stat ed87babf0 HEAD -- .bkit/core/hooks/` is empty, and the file has no uncommitted change. Known-hit check: the same diff on `.bkit/core/engine/install/write.ts` prints 12 insertions and 1 deletion, so the empty result is real.
  - The providers parity test passes (below).
- Test run on HEAD `92135caba`, through `scripts/ci/bkit-machine-lock.sh run --lock tests` (the first entry exited 75 after 60 s waiting for the lock, and the second waited about 18 min): `pnpm exec vitest run` on `.bkit/core/engine/install/write.test.ts`, `.bkit/core/engine/install/write.integration.test.ts`, `.bkit/core/engine/checks/before/index.test.ts`, `.bkit/core/engine/install/modules/core.integration.test.ts` and `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` passed: 5 files, 484 tests, exit 0 (`/private/tmp/claude-501/s/146131903725/scratchpad/verify-h3-tests-2.log`).
- The holistic gate results (`build-holistic-gate-1-2.md`: exit 124 at the 3600 s tests-lock hold limit, after 11 failed cases in the related stage, which were git `ETIMEDOUT` timeouts plus the load-timed-out `check.integration.test.ts` case) are in tests no task's `DONE WHEN` or `TEST FIRST` names. They are not a plan gap here. The workflow routes the gate. `docs/failures.jsonl` already holds `1289-holistic-gate-git-timeouts-and-red-dev` and `shared-checkout-worktrees-integration-git-etimedout-under-load`, so I appended no new row. The gate log is truncated (4179 of 31784 lines kept), so the parts it dropped were not read.
- Test-first audits `build-tests-green-1-1.md`, `-1-2.md` and `-2-1.md` each report Enforced true, Verdict PASS, Gaps 0 and Unproven 0, with no Taken over, Updated tests or Already landed section. `build-tests-red-1-1.md` reports Updated 0 and Gaps 0.
- Decision records: `build-decision-1-1.md` (Q1 = A, by: manager) and `build-decision-1-2.md` (Q2 = B) settle no gap here. `build-decision-1-3.md` and `build-decision-1-4.md` hold only their headers, with no question and no answer.
- Every Derived Test Matrix row maps to a `TEST FIRST` test that its task's `DONE WHEN` names. The plan has no `Documentation Updates` section. The diff adds no error path that `docs/observability.md` would require logging for. `scripts/gate/bkit-text-ceiling.json` is unchanged: its last commit `53e495d82` predates the group start `ed87babf0`.
- The Acceptance Scenario and Open Questions confirmation boxes are still `[ ]`. They are not runbook `DONE WHEN` fields, so they do not gate this verdict.

## Identified Gaps Log

None

