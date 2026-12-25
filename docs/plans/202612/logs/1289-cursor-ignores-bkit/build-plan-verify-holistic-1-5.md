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

4 of 4 (the plan has 4 groups: group 1 holds Tasks 1-5, group 2 holds Task 6, group 3 holds Task 7, group 4 holds Tasks 8 and 9).

## Integration Gaps

0. The four groups work together at HEAD `31b4167ea`:

- Task 1 puts `CURSOR_HOOK_EVENTS` (21 events) in `.bkit/core/engine/install/manifest.ts`. Task 3's `detectCursorHooksUnknownEvent` in `.bkit/core/engine/checks/before/files.ts` imports it from there, so the checks/before → install/modules one-way import rule holds. `install/modules/cursor.ts` re-exports the list.
- The shipped template key `sessionEnd` (Task 1) is on the list. Task 2's hook-command row is scoped to the path `hooks.sessionStop`, so the same echo command under `sessionEnd` is not pruned.
- After Task 2's prune, the upgraded file holds no unknown key, so Task 3's advisory stays quiet. A consumer entry under `sessionStop` keeps the key, and Task 3 then reports it, as the Edge Cases table asks.
- Tasks 7, 8 and 9 change only how Task 3's detector prints the keys. Group 4 replaced Task 7's `oneLine(k, 80)` with `quoteKey(k)` (JSON-quoted, 80-character cut, C0 escaped by `JSON.stringify`, U+007F-U+009F, U+2028, U+2029 and U+FEFF escaped by the regex) and caps the list at `CURSOR_UNKNOWN_EVENTS_SHOWN = 5` plus `and {N} more`. All six `runPreflight — Cursor hooks event keys` tests pass together, Task 7's line-break test included.
- `dist/checks/before/files.js` matches the group 4 source (`CURSOR_UNKNOWN_EVENTS_SHOWN`, `quoteKey`, no `oneLine` import). The earlier `dist/` changes for manifest, cursor module, write and index stay in place.
- The Task 6 deferral row agrees with Cursor's `not run` / `refuse` row in `.bkit/core/.bkit/providers.md` and with the unchanged `ownerPromptGap` in `.bkit/core/hooks/guardrails-tiers.js`.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`, `-1-2.md` and `-1-3.md`: each PASS, 0 gaps, Tasks 1-6, over a plan of 2 groups.
- `build-plan-verify-holistic-1-4.md`: PASS, 0 gaps, Tasks 1-7, over a plan of 3 groups, at HEAD `c8ae8af02`.
- `build-plan-gaps-remediate-holistic-1-1-log.md`: FAIL, Fixed 0, both lines BLOCKED on the holistic gate (tests-lock hold limit and lock waits). No source change.
- Since holistic attempt 4, build challenge round 2 (`build-challenge-2.md`, decision `build-decision-1-6.md`) added group 4 with Tasks 8 and 9. `build-plan-verify-4-1.md`: PASS, Tasks 8 and 9 satisfied.
- Group attempts: `build-plan-verify-1-1.md` (CONCERNS, 5 gaps), `build-plan-verify-1-2.md` (CONCERNS, 1 gap, which Task 6 closed), `build-plan-verify-2-1.md`, `-3-1.md` and `-4-1.md` (each PASS).

## Notes

- Since holistic attempt 4 (`7cd6e2734`), the only source changes are `.bkit/core/engine/checks/before/files.ts`, `.bkit/core/engine/checks/before/index.test.ts` and `dist/checks/before/files.js` (group 4), plus plan, log and ledger rows.
- Task 1 satisfied. `.bkit/shared/.cursor/hooks.json` and `.cursor/hooks.json` both hold `sessionStart`, `sessionEnd`, `beforeShellExecution`, `preToolUse` and `preCompact`. `git grep -n sessionStop -- .bkit/shared .bkit/core/engine` prints only the generic merge data (`write.test.ts:1209`, `:1326`) and the Task 2 and 3 code and tests.
- Task 2 satisfied. One string `hook: true` row sits at `write.ts:661-667`, the emptied-key drop is in `pruneRetiredSettingsEntries`, and `docs/migrations.md:57` has the row. The five TEST FIRST tests pass.
- Task 3 satisfied. `runPreflight` calls the detector after the JSON drift loop, and the documented-key fixture with `afterFileEdit` raises no advisory.
- Task 4 satisfied. I re-ran `node dist/cli.js check` with the current `dist/` in `/private/tmp/claude-501/s/146131903725/scratchpad/dogfood-fresh` and `/private/tmp/claude-501/s/146131903725/scratchpad/dogfood-upgraded`: both `.cursor/hooks.json` files hold only documented keys, and neither output names `cursor-hooks-unknown-event`. Both exit 1 on unrelated advisories, because the scratch copies predate later doc changes. Known-hit check: a copy of `dogfood-upgraded` with a `sessionStop` key added gives 1 hit. `git grep -n -i "runs no bkit hook\|sessionStop" -- .bkit/core/.bkit` prints only `install.md:234`, the retired-list sentence Task 4's UPDATE requires, with no Cursor claim. The latest row of deferral `1198-cursor-hooks-sessionstop-event-unknown` (line 883) is CLOSED. Carried caveat: the upgraded scratch file predates the remediation rewrite of the Task 2 prune. The `core.integration.test.ts` tests prove the current code on the same `da97be38` fixture.
- Tasks 5 and 6 satisfied. `grep -c "719-live-checks" docs/deferrals.jsonl` gives 1, the row `1289-live-cursor-checks-deferred-to-owner-use` (OPEN, `hard-blocked`). Its `references` name `1289`, `719-live-checks-deferred-to-owner-use`, the Q126 comment and `Q126`. `git diff --stat ed87babf0 HEAD -- .bkit/core/hooks/guardrails-tiers.js` is empty. Known-hit check: the same diff on `.bkit/core/engine/install/write.ts` prints 12 insertions and 1 deletion.
- Task 7 satisfied, judged by its outcome. Its `DONE WHEN` names `oneLine` as the mechanism, and group 4 replaced it with `quoteKey`. `oneLine` turns a trailing tab into a space and trims it, and that is the exact behaviour Task 9's `DONE WHEN` (decision `build-decision-1-6.md` Q2, `Fix now`) requires removing. So the later task's `DONE WHEN` governs that one clause. Running `oneLine` over the already-escaped text would change nothing. The parts of Task 7's `DONE WHEN` that check outcomes still hold: each key has a length cap, and the test asserts no C0/C1 or U+2028/U+2029 character, a length under 1200, and exactly one `## ` heading and one `**Action:**` line.
- Tasks 8 and 9 satisfied. At most 5 keys are named, each cut to 80 characters, and every printed key is JSON-quoted, so no printed name equals a `CURSOR_HOOK_EVENTS` name. The three TEST FIRST tests pass.
- Test run on HEAD `31b4167ea`, through `scripts/ci/bkit-machine-lock.sh run --lock tests`: `pnpm exec vitest run` on `.bkit/core/engine/install/write.test.ts`, `.bkit/core/engine/install/write.integration.test.ts`, `.bkit/core/engine/checks/before/index.test.ts`, `.bkit/core/engine/install/modules/core.integration.test.ts` and `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` passed: 5 files, 488 tests, exit 0 (`/private/tmp/claude-501/s/146131903725/scratchpad/verify-h5-tests.log`). That is the 485 tests of attempt 4 plus the 3 group 4 tests.
- Test-first audits: `build-tests-green-1-1.md`, `-1-2.md`, `-2-1.md`, `-3-1.md` and `-4-1.md` each report Enforced true, Verdict PASS, Gaps 0 and Unproven 0, with no Taken over, Updated tests or Already landed section. `build-tests-red-1-1.md`, `-3-1.md` and `-4-1.md` report Updated 0 and Gaps 0.
- Decision records (per `bkit decisions answers`): `build-decision-1-1.md` Q1 Accept (assumed, not the owner's acceptance; it accepts no gap here). `build-decision-1-2.md` Q2 Fix now (Task 6). `build-decision-1-5.md` Q1 Try again (rerun). `build-decision-1-6.md` Q1 and Q2 Fix now (Tasks 8 and 9). `build-decision-1-3.md` and `-1-4.md` hold only their headers. No record accepts a gap.
- Every Derived Test Matrix row maps to a `TEST FIRST` test that its task's `DONE WHEN` covers. The plan has no `Documentation Updates` section. The diff adds no error path that `docs/observability.md` would require logging for. `git diff --stat ed87babf0 HEAD -- ':(glob)**/bkit-text-ceiling.json'` is empty.
- `build-holistic-gate-1-4.md` ends `[bkit:gate:changed] every stage passed`. The log is truncated (2573 of 20863 lines kept), so the dropped lines were not read.
- For the owner, not a gap: challenge round 2 added three OPEN deferral rows on `files.ts:227`: `...-a35b42b4` (LOW, trailing space in a key), `...-bd5a9731` (LOW, backticks in a key break the code span) and `...-983d22c5` (out-of-goal MEDIUM, thousands of short keys). Round 1's `...-b5c7f1c0` row is still OPEN, although Task 7 fixes that finding. No `DONE WHEN` asks for any of them to be closed.
- Outside the tasks' fields, no gap: the `node` skill install (`.agents/skills/node/`, `.claude/skills/node`, `skills-lock.json`), the graph-refresh symbol counts in `DETAILS.md` and `docs/capabilities.md`, `.bkit/version`, `.bkit/friction.jsonl` and `docs/failures.jsonl`.
- The Acceptance Scenario and Open Questions confirmation boxes are still `[ ]`. They are not runbook `DONE WHEN` fields, so they do not gate this verdict.

## Identified Gaps Log

None
