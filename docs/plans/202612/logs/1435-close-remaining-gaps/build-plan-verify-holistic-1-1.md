Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

1 of 1

## Integration Gaps

0. The plan has one group. Its parts fit together: `loadBkitEnv` is the only caller of `isTrackedByGit`, `launchApp` is the only non-test caller of `loadBkitEnv`, and its signature is unchanged. Both docs describe the rule the code applies.

## Previously Attempted

None. This is the first holistic attempt. The group 1 report `build-plan-verify-1-1.md` was `PASS`.

## Notes

- **Tests run:** `launch.test.ts` and `launch.integration.test.ts`, by file name: 70 of 70 passed. That covers the 9 planned tests, the 7 regression guards and every existing test. The branch removes no line from either test file. The Unicode-case test ran because this disk ignores letter case; it is skipped on a disk that does not.
- **TASK 1:** `isTrackedByGit` lists two levels and compares `dev` and `ino` from `lstat`. A listed path that is not on disk is skipped before `lstatSync`. A real `.bkit` folder that holds its own `.git` is ignored with its own warning, and a `.bkit` link to such a folder still loads.
- **TASK 2:** the tracked-file warning says to check or delete the file before the quoted `git rm --cached` command, and looks for `.bkit` before `.bkit/.env`. The failed-listing warning keeps its cause and says to run `git status`, fix the problem and launch again.
- **TASK 3:** `launch.ts` and `dist/commands/launch.js` give the same output after normalising both with esbuild (no build was run). `.bkit/providers.md` differs from its source only in the managed marker, and its hash matches `.bkit/version`. `pnpm bkit:text:ceiling check` passed. `pnpm bkit:lint:prose` passed with 0 errors and 3 warnings.
- **Derived Test Matrix:** every row has its test in a `DONE WHEN` or `TEST FIRST` field. The outside-repo and no-Git cases use existing tests, as TASK 1 says.
- **Changed files outside the task fields:** `DETAILS.md` and `docs/capabilities.md` (one symbol count each), which the run instructions in the brief's `Deviations` allow. `.bkit/friction.jsonl` and `docs/knowledge.jsonl` are ledger rows. No `bkit-text-ceiling.json` changed.
- **Sensitive files:** the owner's `Accept` in `build-decision-1-1.md` (`by: owner`, `assumed: false`) lists `launch.ts` and `dist/commands/launch.js`, and the change matches what it approved.
- **Test-first audit (group 1):** `Enforced: true`, 0 gaps, 0 unproven.
- **Not run here:** the holistic gate and `bkit:generate`. The task log's `BLOCKED` line says that the `bkit:generate` render tests did not run because the tests lock was busy. The step's later status row is `DONE`, but no supplied file shows those render tests passing. No `DONE WHEN` names them.
- **Not a gap, ledger:** the four deferral rows this plan closes are still `OPEN` in `docs/deferrals.jsonl`. No task or `DONE WHEN` asks for closing them, so a later step or the caller has to.
- **Not a gap, comment:** a comment in the existing 1 MiB test (`launch.integration.test.ts:110`) still names the old listing command `git ls-files -s -- .bkit`. The assertion is unaffected.

## Identified Gaps Log

None

