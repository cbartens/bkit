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

0. The groups work together:

- Task 1 puts `CURSOR_HOOK_EVENTS` in `.bkit/core/engine/install/manifest.ts`. Task 3's detector (`checks/before/files.ts`) imports the list from there, which keeps the checks/before → install/modules one-way import rule. `install/modules/cursor.ts` re-exports the list.
- The template key `sessionEnd` (Task 1) is on the list. Task 2's hook-command row is scoped to the path `hooks.sessionStop`, so the same echo command under the shipped `sessionEnd` key is not pruned. The unit test's template ships exactly that shape.
- After Task 2's prune, the upgraded file holds no unknown key, so Task 3's advisory stays quiet. The `da97be38` integration tests prove this. A consumer's own entry under `sessionStop` keeps the key, and Task 3 then reports it, as the Edge Cases table asks.
- The `dist/` copies carry all three changes (`dist/install/manifest.js`, `dist/install/modules/cursor.js`, `dist/install/write.js:542`, `dist/checks/before/files.js`).
- The rendered mirrors `.bkit/install.md`, `.bkit/prompts.md` and `.bkit/providers.md` carry the same changed lines as their `.bkit/core/.bkit/` sources. `.cursor/hooks.json` in this repo has no `sessionStop`.
- The Task 6 deferral row (`1289-live-cursor-checks-deferred-to-owner-use`) agrees with the providers.md Cursor row (`not run` / `refuse`) and with the unchanged `ownerPromptGap` in `.bkit/core/hooks/guardrails-tiers.js`.

## Previously Attempted

- `build-plan-verify-1-1.md`: CONCERNS, 5 gaps. `build-plan-gaps-remediate-1-1-log.md` fixed the Task 2 object/deep-equality route and the three Task 4 doc gaps. It logged the two live-check gaps as BLOCKED. Owner answer Q126 D then moved those checks to one deferral row.
- `build-plan-verify-1-2.md`: CONCERNS, 1 gap (the Task 5 deferral row was missing). `build-decision-1-2.md` gave Q2 = B (fix now), which added Task 6 in group 2.
- `build-plan-verify-2-1.md`: PASS, Task 6 satisfied.

## Notes

- Task 1 satisfied. The template keys are `sessionStart`, `sessionEnd`, `beforeShellExecution`, `preToolUse` and `preCompact`. `git grep -n sessionStop -- .bkit/shared .bkit/core/engine` prints only the generic merge data (`write.test.ts:1209`, `:1326`) and the Task 2 and 3 code and tests.
- Task 2 satisfied. `RETIRED_SETTINGS_ENTRIES` has one string `hook: true` row (`write.ts:661-667`). `pruneRetiredSettingsEntries` drops the emptied `hooks.<event>` key. There is no object value and no deep equality. `docs/migrations.md` has the row. The count test filters `.claude/settings.json` rows only, so it needed no change.
- Task 3 satisfied. `runPreflight` calls `detectCursorHooksUnknownEvent` after the JSON drift loop. The allow-list comment names `CURSOR_HOOK_EVENTS`. The documented-key fixture includes `afterFileEdit` and raises no advisory.
- Task 4 satisfied. Both scratch consumers (`/private/tmp/claude-501/s/146131903725/scratchpad/dogfood-fresh` and `/private/tmp/claude-501/s/146131903725/scratchpad/dogfood-upgraded`) were re-read on disk. Both hold only documented keys. `git grep -n sessionStop -- .bkit/shared .bkit/core` prints only the engine hits above plus `.bkit/core/.bkit/install.md:234`. That line is the retired-list sentence that Task 4's own UPDATE requires, and it describes the migration row. It makes no Cursor claim. Deferral `1198-cursor-hooks-sessionstop-event-unknown` is CLOSED.
  - Caveat carried from attempt 1-2: the upgraded scratch file was written before the remediation replaced the Task 2 prune. The current code is proven on the same `da97be38` fixture by the passing `core.integration.test.ts` tests.
- Task 5 satisfied as of group 2:
  - `docs/deferrals.jsonl` now holds the one row; `grep -c "719-live-checks"` gives 1.
  - `git diff ed87babf0 HEAD -- .bkit/core/hooks/guardrails-tiers.js` is empty, and the file has no uncommitted change.
  - The providers parity test passes.
  - Cursor's verification row reads `not run`.
- Task 6 satisfied. The row's `references` name `1289`, `719-live-checks-deferred-to-owner-use` and Q126. Its `reason` is `hard-blocked`. Its `description` names the blocker: a person is needed at Cursor's approval card.
- Test run: `pnpm exec vitest run` on `.bkit/core/engine/install/write.test.ts`, `.bkit/core/engine/install/write.integration.test.ts`, `.bkit/core/engine/checks/before/index.test.ts`, `.bkit/core/engine/install/modules/core.integration.test.ts` and `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` gave 5 files and 484 tests passed.
- Test-first audits `build-tests-green-1-1.md`, `build-tests-green-1-2.md` and `build-tests-green-2-1.md` each report Enforced true, Verdict PASS, Gaps 0 and Unproven 0. None has a Taken over, Updated tests or Already landed section. `build-tests-red-1-1.md` reports Updated 0.
- Decision records:
  - `build-decision-1-1.md` (Q1 = A, by: manager) accepts the plan's two design choices.
  - `build-decision-1-2.md` (Q2 = B) sent Task 5's gap to Task 6.
  - Neither record is needed to close a gap here.
- Every Derived Test Matrix row maps to a TEST FIRST test that its task's DONE WHEN names. The plan has no `Documentation Updates` section. The diff adds no error path that `docs/observability.md` would require logging for. No `bkit-text-ceiling.json` changed.
- Out of the tasks' fields, no gap:
  - The build-skills step installed the `node` skill (`.agents/skills/node/`, `.claude/skills/node`, `skills-lock.json`).
  - A graph refresh changed the symbol counts in `DETAILS.md` and `docs/capabilities.md`.
  - `.bkit/version` and `.bkit/friction.jsonl` changed.
- The Acceptance Scenario and Open Questions human-confirmation boxes are still `[ ]`. They are not runbook `DONE WHEN` fields, so they do not gate this verdict.

## Identified Gaps Log

None
