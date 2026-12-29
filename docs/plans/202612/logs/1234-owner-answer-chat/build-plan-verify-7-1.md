Verdict: PASS
Failures: 0
Fixable: false
Tasks: 17, 18, 19
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 7

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Inputs: `build-brief-7-1.md` (no `Deviations`), `build-diff-7-1.md`, the group 7 tests and tasks logs, `build-tests-green-7-1.md`, `build-decision-1-1.md` to `build-decision-1-4.md`, and `tmp/1234-anchor-scope.md`. No `build-plan-current.md`, no earlier group 7 verify report and no group 7 gaps-remediate log exist.
- TASK 17: DONE WHEN met. `askProgramForms` in `.bkit/core/engine/install/shell-permissions.ts` adds `../*/bkit`, `node_modules/*/bkit` and the quoted `"./*/bkit"`, `"../*/bkit"` and `"node_modules/*/bkit"`, in every glob shape and after `cd * &&`. `COVERED_OWNER_ANSWER_COMMANDS` and the new loop in `verifyShellPermissionParity` report, by command, each covered form that `classifyShell` asks for and no Claude row or OpenCode glob asks for. A probe found that `classifyShell` asks for all 22 listed forms, so the loop's `continue` skips none, and with the owner rows dropped each form is reported once for Claude and once for OpenCode. `providers.md` (source and mirror) lists the covered path forms and names the forms left to the hook, saying that they run with no prompt on OpenCode outside a bkit-manage run and on Cursor. The changed text has no issue numbers.
- TASK 18: DONE WHEN met in substance. The quoted and variable spellings (`--by="owner"`, `--by='owner'`, `"--by=owner"`, `--by=$*`, `--by="$*"`) come from a new `askGlobFlagSpellings`, which `askGlobs` uses for every program form in all four shapes. `askFlagSpellings` itself still yields the two plain spellings. The DONE WHEN names `askFlagSpellings`, but `codexSpecsForAskRow` calls `askFlagSpellings` (`shell-permissions.ts:986`), so changing that function would have changed the Codex rules that the same DONE WHEN says stay unchanged. The split keeps Codex unchanged, and `codexSpecsForAskRow` is not in the diff. `BKIT_OWNER_ASK_ROW` in `host-permissions.ts` now admits the new spellings.
- TASK 19: DONE WHEN met. `ASK_RUNNER_PREFIXES` adds `pnpm -s` and `npx @cbartens/`, `node "*/cli.js"` is added (and the same for `cli.ts`), quoted relative paths are added, and every form also gets `cd *; ` before it. The fixed parity list holds each Task 19 form. The wrapper forms stay on the `providers.md` list of forms left to the hook.
- Probe (scratch script, not committed): 2016 generated Claude ask rows, 0 starting `Bash(*`, 0 failing `BKIT_OWNER_ASK_ROW`. 2016 OpenCode ask globs, 0 starting `*`. `verifyShellPermissionParity()` returns `[]`. The sha256 of `.claude/settings.json`, `.opencode/opencode.json` and `.bkit/providers.md` matches `.bkit/version`, and `dist/install/shell-permissions.js` carries the new code.
- Test-first audit (`build-tests-green-7-1.md`): `Enforced: true`, 0 gaps, 0 unproven. Already landed: Task 19 `.bkit/core/engine/install/shell-permissions.test.ts` "the widened owner-answer ask rows still give no ask for a command that only quotes the phrase". The tests step's reason: it guards against over-widening, and the anchored rows already gave quote-only commands no ask, so no red was due. No `Taken over` or `Updated tests` section.
- The code step (commit d3fe1a5ba) widened the shared test helpers `ANCHORED_OWNER_ASK_ROW` and `ANCHORED_OWNER_ASK_GLOB` in `shell-permissions.test.ts`. The change adds only the five spellings Task 18 requires and keeps the no-bare-`*` anchor. It fixes a test the new rows would break, so it is no gap.
- Derived Test Matrix rows for Tasks 17-19: each row's test is named in its task's `TEST FIRST`, exists and passes. The DONE WHEN fields describe the behaviour those tests check rather than naming the test titles. No task adds an error path, so `docs/observability.md` logging does not apply. The `providers.md` Documentation Updates row is covered for these tasks.
- Test runs (load below 10, named files only): with `shell-permissions.test.ts` alone, all 32 tests passed once. A second run of that file alone and a run of it with `.bkit/core/engine/checks/after/host-permissions.test.ts` each failed 3 tests by timeout at the 30000 ms local limit: "generated host patterns match classifyShell on every host and fail on table drift", "the parity check reports a row that is neither rendered nor on the host's hook-only list" and "the parity check reports a table row that a host's built output carries no entry for". `host-permissions.test.ts` passed. All five group 7 TEST FIRST tests passed in every run, at 7.6-8.2 s each. Cause, measured: one `verifyShellPermissionParity()` call took 2950-8883 ms with the 2016 owner rows, and 60-229 ms with them dropped. No group 7 task names the three timing-out tests. Under the Group-mode rule they are not a gap here, and `bkit:gate:static-unit` handles them. Every test that calls the parity check took 7.6-14.5 s locally, above the 5 s unit limit that CI uses (`vitest.timeout-budget.ts`). Recorded as failure `1234-owner-ask-rows-slow-shell-permission-parity-timeouts` in `docs/failures.jsonl`.
- `.bkit/friction.jsonl` changed in the group diff with an orchestrator `steps-finish-generate/build-plan-tasks` row, which no task covers. It was left alone.

## Identified Gaps Log

None

