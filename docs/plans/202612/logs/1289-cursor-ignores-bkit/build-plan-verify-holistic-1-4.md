Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 (the plan has 3 groups: group 1 holds Tasks 1-5, group 2 holds Task 6, group 3 holds Task 7).

## Integration Gaps

0. The three groups work together at HEAD `c8ae8af02`:

- Task 1 puts `CURSOR_HOOK_EVENTS` (21 events) in `.bkit/core/engine/install/manifest.ts`. Task 3's `detectCursorHooksUnknownEvent` in `.bkit/core/engine/checks/before/files.ts` imports it from there, so the checks/before → install/modules one-way import rule holds. `install/modules/cursor.ts` re-exports the list.
- The shipped template key `sessionEnd` (Task 1) is on the list. Task 2's hook-command row is scoped to the path `hooks.sessionStop`, so the same echo command under `sessionEnd` is not pruned.
- After Task 2's prune, the upgraded file holds no unknown key, so Task 3's advisory stays quiet. A consumer entry under `sessionStop` keeps the key, and Task 3 then reports it, as the Edge Cases table asks.
- Task 7 (group 3) changes only how Task 3's detector prints the keys: `names` is built from `oneLine(k, 80)`, and both `detect` and `action` use only `names`. The two Task 3 tests and the Task 7 test pass together in `.bkit/core/engine/checks/before/index.test.ts`.
- `dist/` carries every code change, Task 7's included (`dist/checks/before/files.js` imports `oneLine` and uses `oneLine(k, 80)`; `dist/install/manifest.js`, `dist/install/modules/cursor.js`, `dist/install/write.js`, `dist/checks/before/index.js`).
- The Task 6 deferral row agrees with Cursor's `not run` / `refuse` row in `.bkit/core/.bkit/providers.md` and with the unchanged `ownerPromptGap` in `.bkit/core/hooks/guardrails-tiers.js`.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`, `-1-2.md` and `-1-3.md`: each PASS, 0 gaps, Tasks 1-6, over a plan of 2 groups.
- `build-plan-gaps-remediate-holistic-1-1-log.md`: FAIL, Fixed 0. Both lines are BLOCKED on the holistic gate (tests-lock hold limit and lock waits). It made no source change.
- Since holistic attempt 3, build challenge round 1 (`build-challenge-1.md`, `build-challenge-2.md`) added group 3 with Task 7. `build-plan-verify-3-1.md`: PASS, Task 7 satisfied.
- Group attempts: `build-plan-verify-1-1.md` (CONCERNS, 5 gaps), `build-plan-verify-1-2.md` (CONCERNS, 1 gap, which Task 6 closed), `build-plan-verify-2-1.md` (PASS), `build-plan-verify-3-1.md` (PASS).

## Notes

- Task 1 satisfied. `.bkit/shared/.cursor/hooks.json` and `.cursor/hooks.json` both hold `sessionStart`, `sessionEnd`, `beforeShellExecution`, `preToolUse` and `preCompact`. `git grep -n sessionStop -- .bkit/shared .bkit/core/engine` prints only the generic merge data (`write.test.ts:1209`, `:1326`) and the Task 2 and 3 code and tests.
- Task 2 satisfied. One string `hook: true` row sits at `write.ts:661-667`, and the emptied-key drop is in `pruneRetiredSettingsEntries`. There is no object value and no deep equality. `docs/migrations.md` has the row `Retired Cursor sessionStop hook entry removed`. The one-line upgrade output is proven by `prints one retired-entry line for the Cursor sessionStop entry`.
- Task 3 satisfied. `runPreflight` calls the detector after the JSON drift loop, and the allow-list comment names `CURSOR_HOOK_EVENTS`. The documented-key fixture includes `afterFileEdit` and raises no advisory.
- Task 4 satisfied:
  - Both scratch consumers (`/private/tmp/claude-501/s/146131903725/scratchpad/dogfood-fresh` and `/private/tmp/claude-501/s/146131903725/scratchpad/dogfood-upgraded`) still hold only documented keys in `.cursor/hooks.json`.
  - I re-ran `node dist/cli.js check` in both with the current `dist/` (Task 7 included). Neither output names `cursor-hooks-unknown-event`. Both exit 1 on unrelated advisories, because the scratch copies predate later doc changes. Known-hit check: a copy of `dogfood-upgraded` with a `sessionStop` key added gives one `cursor-hooks-unknown-event` hit, so the empty result is real.
  - `.cursor/hooks.json` in this repo has no `sessionStop`. `git grep -n sessionStop -- .bkit/shared .bkit/core` adds only `install.md:234` and the advisory text at `files.ts:232` to the engine hits above. `git grep -n -i "runs no bkit hook\|sessionStop" -- .bkit/core/.bkit` prints only `install.md:234`. That is the retired-list sentence Task 4's own UPDATE requires, and it makes no Cursor claim.
  - The latest row of deferral `1198-cursor-hooks-sessionstop-event-unknown` (line 883) is CLOSED.
  - Carried caveat: the upgraded scratch file predates the remediation rewrite of the Task 2 prune. The current code is proven on the same `da97be38` fixture by the `core.integration.test.ts` tests.
- Tasks 5 and 6 satisfied. `grep -c "719-live-checks" docs/deferrals.jsonl` gives 1, the row `1289-live-cursor-checks-deferred-to-owner-use`. Its `references` name `1289`, `719-live-checks-deferred-to-owner-use`, the Q126 comment and `Q126`. `git diff --stat ed87babf0 HEAD -- .bkit/core/hooks/guardrails-tiers.js` is empty, and `git status` shows no uncommitted change under `.bkit/core/hooks`. Known-hit check: the same diff on `.bkit/core/engine/install/write.ts` prints 12 insertions and 1 deletion.
- Task 7 satisfied. `oneLine` (`.bkit/core/engine/shared/text.ts:37`) folds each key with an 80-character cap, and the test checks for no C0/C1 or U+2028/U+2029 character, a length bound, and exactly one `## ` heading and one `**Action:**` line.
- Test run on HEAD `c8ae8af02`, through `scripts/ci/bkit-machine-lock.sh run --lock tests` (load about 7): `pnpm exec vitest run` on `.bkit/core/engine/install/write.test.ts`, `.bkit/core/engine/install/write.integration.test.ts`, `.bkit/core/engine/checks/before/index.test.ts`, `.bkit/core/engine/install/modules/core.integration.test.ts` and `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` passed: 5 files, 485 tests, exit 0 (`/private/tmp/claude-501/s/146131903725/scratchpad/verify-h4-tests.log`). That is the 484 of attempt 3 plus Task 7's test.
- Test-first audits: `build-tests-green-1-1.md`, `-1-2.md`, `-2-1.md` and `-3-1.md` each report Enforced true, Verdict PASS, Gaps 0 and Unproven 0. None has a Taken over, Updated tests or Already landed section. `build-tests-red-1-1.md` and `build-tests-red-3-1.md` report Updated 0 and Gaps 0.
- Decision records: `build-decision-1-1.md` (Q1 = A, by: manager) and `build-decision-1-2.md` (Q2 = B) settle no gap here. `build-decision-1-3.md`, `-1-4.md` and `-1-5.md` hold only their headers, with no question and no answer.
- Every Derived Test Matrix row, the Task 7 row included, maps to a `TEST FIRST` test that its task's `DONE WHEN` covers. The plan has no `Documentation Updates` section. The diff adds no error path that `docs/observability.md` would require logging for. `scripts/gate/bkit-text-ceiling.json` is unchanged: `git diff --stat ed87babf0 HEAD` on the glob is empty, and its last commit `53e495d82` is an ancestor of the group start `ed87babf0`.
- For the owner's information, not a gap: the challenge's deferral row `1289-cursor-ignores-bkit-challenge-out-of-goal-bkit-core-engine-checks-before-files-ts-226-b5c7f1c0` is still `OPEN`, although Task 7 fixes that finding. No `DONE WHEN` asks for it to be closed. The LOW uninstall finding (`...-uninstall-ts-812-f24d6ba5`) stays `OPEN` as a low-severity deferral.
- Outside the tasks' fields, no gap: the build-skills step installed the `node` skill (`.agents/skills/node/`, `.claude/skills/node`, `skills-lock.json`, which also re-sorted its keys and moved `"version": 2` to the end). A graph refresh changed the symbol counts in `DETAILS.md` and `docs/capabilities.md`. `.bkit/version`, `.bkit/friction.jsonl` and `docs/failures.jsonl` also changed.
- The holistic gate results (`build-holistic-gate-1-1.md` to `-1-3.md`) are in tests that no task's `DONE WHEN` or `TEST FIRST` names. `docs/failures.jsonl` already holds `1289-holistic-gate-git-timeouts-and-red-dev` and `shared-checkout-worktrees-integration-git-etimedout-under-load`, so I appended no new row.
- The Acceptance Scenario and Open Questions confirmation boxes are still `[ ]`. They are not runbook `DONE WHEN` fields, so they do not gate this verdict.

## Identified Gaps Log

None
