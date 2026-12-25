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

0. The groups still work together at HEAD `673dc27b6`, after the dev merge `8305df51f`:

- `CURSOR_HOOK_EVENTS` lives in `.bkit/core/engine/install/manifest.ts`. Task 3's detector in `checks/before/files.ts` imports it from there, so the checks/before → install/modules one-way import rule holds. `install/modules/cursor.ts` re-exports the list.
- The shipped template key `sessionEnd` (Task 1) is on the list. Task 2's hook-command row is scoped to the path `hooks.sessionStop`, so the same echo command under `sessionEnd` is not pruned.
- After Task 2's prune, the upgraded file holds no unknown key, so Task 3's advisory stays quiet. A consumer entry under `sessionStop` keeps the key, and Task 3 then reports it.
- `dist/` carries all three code changes (`dist/install/manifest.js`, `dist/install/modules/cursor.js`, `dist/install/write.js:542` and `:818`, `dist/checks/before/files.js`, `dist/checks/before/index.js`).
- The mirrors `.bkit/install.md`, `.bkit/providers.md` and `.bkit/prompts.md` differ from their `.bkit/core/.bkit/` sources only by the rendered marker line and the OpenCode override example rows, which is the same difference `dev` shows.
- The Task 6 deferral row agrees with Cursor's `not run` / `refuse` row in `providers.md` and with the unchanged `ownerPromptGap` in `.bkit/core/hooks/guardrails-tiers.js`.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: PASS, 0 gaps, Tasks 1-6.
- `build-plan-gaps-remediate-holistic-1-1-log.md`: FAIL, Fixed 0. Both lines are BLOCKED on the holistic gate (test-lock hold limit, exit 124, and lock waits, exit 81). It made no source change.
- `manager-diagnose-1.md`: CONCERNS. The gate's red cases are `spawnSync git ETIMEDOUT` timeouts under machine load in `shared-checkout.integration.test.ts` and `worktrees.integration.test.ts`, plus a leaked nested-gate format report that dev already fixes. It found no code defect in this branch.
- Group attempts: `build-plan-verify-1-1.md` (CONCERNS, 5 gaps), `build-plan-verify-1-2.md` (CONCERNS, 1 gap, which Task 6 closed), `build-plan-verify-2-1.md` (PASS).

## Notes

- Since holistic attempt 1, the branch gained only the dev merge `8305df51f` and record commits. `git diff --stat 98da8c424 HEAD` outside `docs/plans` touches only dev's files (`checks/after/host-permissions*`, `scripts/gate/bkit-gate-changed.test.mjs`, ledgers, stats, `docs/roadmap.md`). None of them is a task file.
- Task 1 satisfied. Both `.bkit/shared/.cursor/hooks.json` and `.cursor/hooks.json` hold `sessionStart`, `sessionEnd`, `beforeShellExecution`, `preToolUse` and `preCompact`. `git grep -n sessionStop -- .bkit/shared .bkit/core/engine` prints only the generic merge data (`write.test.ts:1209`, `:1326`) and the Task 2 and 3 code and tests.
- Task 2 satisfied. There is one string `hook: true` row at `write.ts:661-667`, and the emptied-key drop is in `pruneRetiredSettingsEntries`. `docs/migrations.md:57` has the row. The one-line upgrade output is proven by `prints one retired-entry line for the Cursor sessionStop entry`.
- Task 3 satisfied. `runPreflight` calls `detectCursorHooksUnknownEvent` after the JSON drift loop, and the allow-list comment names `CURSOR_HOOK_EVENTS`. The documented-key fixture includes `afterFileEdit` and raises no advisory.
- Task 4 satisfied:
  - The scratch consumers `/private/tmp/claude-501/s/146131903725/scratchpad/dogfood-fresh` and `/private/tmp/claude-501/s/146131903725/scratchpad/dogfood-upgraded` still exist, and their `.cursor/hooks.json` holds only documented keys.
  - `git grep -n -i "runs no bkit hook\|sessionStop" -- .bkit/core/.bkit` prints only `install.md:234`. That is the retired-list sentence Task 4's own UPDATE requires, and it makes no Cursor claim.
  - The latest row of deferral `1198-cursor-hooks-sessionstop-event-unknown` (line 883) is CLOSED.
  - Carried caveat: the upgraded scratch file predates the attempt-1 rewrite of the Task 2 prune. The current code is proven on the same `da97be38` fixture by the `core.integration.test.ts` tests.
- Tasks 5 and 6 satisfied:
  - `grep -c "719-live-checks" docs/deferrals.jsonl` gives 1, the row with key `1289-live-cursor-checks-deferred-to-owner-use`, whose `references` name `1289`, `719-live-checks-deferred-to-owner-use` and the Q126 comment.
  - `git diff ed87babf0 HEAD -- .bkit/core/hooks/guardrails-tiers.js` is empty, also after the dev merge.
  - The providers parity test passes.
- Test run on HEAD (load ~17): `pnpm exec vitest run` on `.bkit/core/engine/install/write.test.ts`, `.bkit/core/engine/install/write.integration.test.ts`, `.bkit/core/engine/checks/before/index.test.ts`, `.bkit/core/engine/install/modules/core.integration.test.ts` and `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` passed: 5 files, 484 tests.
- The holistic gate failures (`build-holistic-gate-1-1.md`: `failed: related`, 4 shared-checkout cases and 1 worktrees case timed out) are in tests that no task's `DONE WHEN` or `TEST FIRST` names. They are not a plan gap here. The workflow routes the gate, and `docs/failures.jsonl` already holds `1289-holistic-gate-git-timeouts-and-red-dev` and `shared-checkout-worktrees-integration-git-etimedout-under-load` for them, so I appended no new row.
- Test-first audits `build-tests-green-1-1.md`, `-1-2.md` and `-2-1.md` each report Enforced true, Verdict PASS, Gaps 0 and Unproven 0. None has a Taken over, Updated tests or Already landed section. `build-tests-red-1-1.md` reports Updated 0.
- Decision records: `build-decision-1-1.md` (Q1 = A, by: manager) and `build-decision-1-2.md` (Q2 = B) settle no gap here. `build-decision-1-3.md` and `build-decision-1-4.md` hold only their headers, with no question and no answer.
- Every Derived Test Matrix row maps to a `TEST FIRST` test that its task's `DONE WHEN` names. The plan has no `Documentation Updates` section. The diff adds no error path that `docs/observability.md` would require logging for. No `bkit-text-ceiling.json` changed (`git diff --stat ed87babf0 HEAD` on the glob is empty).
- The Acceptance Scenario and Open Questions confirmation boxes are still `[ ]`. They are not runbook `DONE WHEN` fields, so they do not gate this verdict.

## Identified Gaps Log

None
