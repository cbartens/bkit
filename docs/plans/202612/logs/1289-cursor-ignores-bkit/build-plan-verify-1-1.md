Verdict: CONCERNS
Failures: 5
Fixable: true
Tasks: 1, 3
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

None

## Notes

- The supplied brief `build-brief-1-1.md` predates two plan revisions committed after the group ran (`84da192d5` for owner answer Q97 `q97 A`, `5a3e0a3cd` for owner answer Q98 `q98 A`; status.jsonl rows at 2026-12-24T12:20:25Z and 12:21:45Z). The tasks were judged against the plan as it stands at HEAD, `docs/plans/202612/1289-cursor-ignores-bkit-plan.md`. Under that plan, Task 2 must reuse the hook-command rows with no object values and no deep equality; Task 4 must clean the stale Cursor wording by its content, including `.bkit/core/.bkit/prompts.md`; and Task 1's DONE WHEN no longer names line numbers.
- Task 1 satisfied. `.bkit/shared/.cursor/hooks.json` and `.cursor/hooks.json` both have the keys `sessionStart`, `sessionEnd`, `beforeShellExecution`, `preToolUse` and `preCompact`. `git grep -n sessionStop -- .bkit/shared .bkit/core/engine` prints only the generic merge data (`write.test.ts:1209`, `:1326`) and the Task 2 and 3 code and tests. Both planned tests pass.
- Task 2 not satisfied. Its DONE WHEN tests pass, and the `docs/migrations.md` row exists. But the code takes the object/deep-equality route that the revised UPDATE fields forbid (see the gap). The count test at `write.test.ts:1703` counts only `.claude/settings.json` rows, so under the revised wording ("if it counts `.cursor/hooks.json` rows") it needs no change.
- Task 3 satisfied. `detectCursorHooksUnknownEvent` is in `checks/before/files.ts` and is called after the JSON drift loop in `runPreflight`, and the allow-list comment names `CURSOR_HOOK_EVENTS`. Both tests pass, and the documented-key fixture includes `afterFileEdit` plus the shipped keys.
- Tasks 4 and 5 not satisfied. Their live Cursor IDE/CLI checks are only logged as PENDING/BLOCKED, and the brief's Deviations direct exactly that, but those log lines never satisfy a DONE WHEN. Q97 is now answered (`q97 A`), so Task 5 waits on no open choice. `guardrails-tiers.js` is untouched, as the Deviations require.
- Test run: `pnpm exec vitest run` on `.bkit/core/engine/install/write.test.ts`, `.bkit/core/engine/install/write.integration.test.ts`, `.bkit/core/engine/checks/before/index.test.ts` and `.bkit/core/engine/install/modules/core.integration.test.ts`: 4 files, 368 tests passed.
- Test-first audit `build-tests-green-1-1.md`: Enforced true, Verdict PASS, Gaps 0, Unproven 0. It has no Taken over, Updated tests or Already landed sections.
- Decision record `build-decision-1-1.md` (Q1 = A, by: manager) accepts the plan's two design choices and settles no gap here.
- Every Derived Test Matrix row maps to a TEST FIRST test of Task 1, 2 or 3, each in that task's DONE WHEN. The plan has no `Documentation Updates` section. The diff adds no error path that `docs/observability.md` would require logging for. No `bkit-text-ceiling.json` change is in the diff.

## Identified Gaps Log

TASK 2: `.bkit/core/engine/install/write.ts` retires the Cursor entry as an object `value` matched by deep equality (`RetiredSettingsEntry.value` widened to an object, new object branches in `assertRetirableEntry`, `templateShips`, `findRetiredSettingsEntries`, `pruneRetiredSettingsEntries` and the `liveList` filter of `writeTier2JsonContained`, plus `isDeepStrictEqual`), but Task 2 as revised under owner answer Q98 (`q98 A`, issuecomment-8029680330, status.jsonl 2026-12-24T12:21:45Z) requires one hook-command row `{ file: ".cursor/hooks.json", path: "hooks.sessionStop", value: "echo '[bkit] session stopped'", hook: true }` removed through the existing `stripHookCommands` matching, an emptied-key drop for hook rows, and "no second matcher (no object values, no deep equality)"; the `docs/migrations.md` row also says "removed by deep equality" — Fixable: true
TASK 4: stale Cursor claims remain in the doc sources: `.bkit/core/.bkit/prompts.md:488` ("Cursor runs no bkit hook while `.cursor/hooks.json` names `sessionStop`"), `.bkit/core/.bkit/providers.md:322` (Owner answers row: "Cursor runs no bkit hook today (`.cursor/hooks.json` names the unknown `sessionStop` event)") and `.bkit/core/.bkit/providers.md:352` (Cursor's owner-answer verification row), so revised DONE WHEN `git grep -n -i "runs no bkit hook\|sessionStop" -- .bkit/core/.bkit` still prints Cursor claims and the revised `prompts.md` UPDATE is not done (decision Q98, `q98 A`) — Fixable: true
TASK 4: `.bkit/core/.bkit/install.md:234` (and its mirror `.bkit/install.md`) describes the Cursor row as "the registered `{ "command": "echo '[bkit] session stopped'" }` object entry ... (matched by deep equality ...)", but revised Task 4 requires the sentence to cover the `.cursor/hooks.json` hook-command row "the way it covers the other hook rows (no object entry, no deep equality)" (decision Q98, `q98 A`) — Fixable: true
TASK 4: live check not done: no evidence that `Customize → Hooks` in Cursor IDE lists 7 hooks from `.cursor/hooks.json` in `/private/tmp/claude-501/s/146131903725/scratchpad/dogfood-fresh` and `/private/tmp/claude-501/s/146131903725/scratchpad/dogfood-upgraded`, or that `git push --force` is hard-denied there; the tasks log holds only a PENDING LIVE CHECK line (both consumers exist on disk with keys sessionStart, sessionEnd, beforeShellExecution, preToolUse, preCompact) — Fixable: true
TASK 5: not done: the six owner-answer probes of #1282 comment 7879524096 were not run in Cursor IDE (managed run, plain chat, also under Run Everything) or the Cursor CLI, Cursor's row in the `providers.md` owner-answer verification record was not replaced, and the conditional `ownerPromptGap` step (approved by owner answer Q97, `q97 A`, status.jsonl 2026-12-24T12:20:25Z) was not decided; the tasks log holds only a BLOCKED line, and #1234's `ownerPromptGap` is already in `.bkit/core/hooks/guardrails-tiers.js:1410` — Fixable: true
