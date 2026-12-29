Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4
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

- `build-plan-verify-1-1.md`: CONCERNS, 5 gaps (Task 2 object/deep-equality route; three Task 4 stale-doc gaps; Task 4 and Task 5 live Cursor checks).
- `build-plan-gaps-remediate-1-1-log.md`: fixed the Task 2 route and the three Task 4 doc gaps; logged the two live-check gaps BLOCKED. Owner answer Q126 (`Q126 D`, plan commits `cf869c267`, `834ad3564`, `59458eb2a`) then replaced both live checks with one deferral row (Task 5).

## Notes

- The supplied brief `build-brief-1-1.md` predates the plan revisions for owner answers Q97, Q98 and Q126. The tasks were judged against the plan at HEAD, `docs/plans/202612/1289-cursor-ignores-bkit-plan.md`, as in attempt 1. Under it, Task 4 is an on-disk dogfood (no live IDE check) and Task 5 is one deferral row.
- Task 1 satisfied. Both template copies (`.bkit/shared/.cursor/hooks.json`, `.cursor/hooks.json`) hold `sessionStart`, `sessionEnd`, `beforeShellExecution`, `preToolUse`, `preCompact`. `git grep -n sessionStop -- .bkit/shared .bkit/core/engine` prints only the generic merge data (`write.test.ts:1209`, `:1326`) and the Task 2 and 3 code and tests.
- Task 2 satisfied. `RETIRED_SETTINGS_ENTRIES` has one hook-command row (`hook: true`, string value) at `write.ts:661-667`; `pruneRetiredSettingsEntries` drops the emptied `hooks.<event>` key; `isDeepStrictEqual` is gone and `RetiredSettingsEntry.value` is a string. The count test at `write.test.ts:1703` filters `.claude/settings.json` rows only, so it needs no change. `docs/migrations.md` has the row.
- Task 3 satisfied. `detectCursorHooksUnknownEvent` in `checks/before/files.ts`, called after the JSON drift loop in `runPreflight`; the allow-list comment names `CURSOR_HOOK_EVENTS`.
- Task 4 satisfied. Both scratch consumers (`/private/tmp/claude-501/s/146131903725/scratchpad/dogfood-fresh`, `/private/tmp/claude-501/s/146131903725/scratchpad/dogfood-upgraded`) hold only documented keys and no `sessionStop`. `node dist/cli.js check`, run there with the current `dist/`, raises no `cursor-hooks-unknown-event` advisory. Its exit code is 1 from unrelated advisories. `git grep -n -i "runs no bkit hook\|sessionStop" -- .bkit/core/.bkit` prints only `install.md:234`. That line is the retired-list sentence describing the migration row, not a Cursor claim. Deferral `1198-cursor-hooks-sessionstop-event-unknown` is CLOSED. `dist/` is rebuilt and committed. Caveat: the scratch files date from 24 Dec 20:28 AEST, which is before the attempt-1 remediation rewrote the Task 2 prune. The upgraded consumer was therefore written by the replaced object-equality code. The current code is proven on the same `da97be38` fixture by the passing `core.integration.test.ts` tests. The providers.md intro sentence "One Cursor gap leaves the hook unloaded" now names only the Grok Build (Cursor CLI) `cursor_hook_entries` gap, which is current and out of scope (#1283), so it was judged not to be a stale Cursor IDE claim.
- Task 5 not satisfied: the deferral row is missing (gap below). Its other DONE WHEN parts hold: `.bkit/core/hooks/guardrails-tiers.js` is not in the group diff, and `guardrails-parity.integration.test.ts` passes. The gap is settled by the recorded owner decision Q126 (`Q126 D`), so it is Fixable: true.
- Test run: `pnpm exec vitest run` on `write.test.ts`, `write.integration.test.ts`, `checks/before/index.test.ts`, `modules/core.integration.test.ts` and `audits/hooks/guardrails-parity.integration.test.ts`: 5 files, 484 tests passed, exit 0.
- Test-first audit `build-tests-green-1-2.md`: Enforced true, Verdict PASS, Gaps 0, Unproven 0. It has no Taken over, Updated tests or Already landed section.
- Decision record `build-decision-1-1.md` (Q1 = A, by: manager) accepts the plan's two design choices and settles no gap.
- Every Derived Test Matrix row maps to a TEST FIRST test in Task 1, 2 or 3's DONE WHEN. The plan has no `Documentation Updates` section. The diff adds no logged error path. No `bkit-text-ceiling.json` change is in the diff. Only the four approved sensitive files changed.

## Identified Gaps Log

TASK 5: `docs/deferrals.jsonl` holds no deferral row for the live Cursor checks that owner answer Q126 (`Q126 D`, issuecomment-8036923555, status.jsonl directed-change 2026-12-24T22:52:14Z) moved to the owner's own use: no row covers the IDE `Customize → Hooks` listing of the 7 bkit hooks, the `git push --force` hard deny and the six owner-answer probes of #1282 comment 7879524096, and no row references `719-live-checks-deferred-to-owner-use` and Q126 (`grep -n "719-live-checks\|8036923555" docs/deferrals.jsonl` prints nothing; the only 1289 rows are the two `1198-cursor-hooks-sessionstop-event-unknown` rows) — Fixable: true
