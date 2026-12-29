Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 2, 3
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

- Judged against `build-brief-1-2.md` (the newer brief, with the Q118 A revision) and `build-diff-1-1.md` (commit `af4ba395a`). Neither brief's `Deviations` changes a task beyond `publish=false`.
- Checks run in this worktree: `agent-text-ceiling.test.ts` 66 passed and 1 failed; `package-json.test.ts` 11/11; `steps.test.ts` 323/323; `scripts/gate/bkit-gate-changed.test.mjs` 21/21; `tests/shell/bkit-graphify-refresh.bats` 6/6. `node dist/cli.js check` exit 0, `pnpm bkit:graph:check` exit 0 (matches a rebuild at `af4ba395a`), `pnpm bkit:check:dist --ref=HEAD` exit 0.
- TASK 1 not satisfied. The code meets the task (`refresh --worktree` in both graph scripts with identical hunks, `lower --worktree`, `docs/testing.md`, both `templates.md` copies and the `.bkit/version` hash, regenerated graph documents). But one of its four TEST FIRST cases fails on its own assertion. Line 521 compares `git show :.bkit/core/prompts/p1.md` (ends in `\n`, the helper does not trim) with `words(5).trim()`. The tests step owns the correction, and no code step may rewrite it.
- TASK 2 satisfied. A finish now refuses a failed, timed-out (30 minutes, SIGKILL) or malformed-package generation before it commits. The refusal records `steps-finish-generate/<step>`, and the bkit-repo set-aside path still exits 13. `refreshGraph` runs after the source and test locks, and only when changed code exists, the script is declared and Graphify is installed. It refuses a failed refresh or stray outputs. The six matrix cases are reconciled in place. The four deferrals and `build-takeover-tests-leave-capability-graph-stale` are closed, and `steps-finish-bkit-generate-exit-1-flaky` stays `TRIAGED` with its evidence assessment in `build-plan-tasks-1-log.md`. The scratch-consumer check comes from that log and was not re-run, because this step does not build.
- TASK 3 satisfied: the slop, instructions (the dry-run exits 1 on findings), mirror, graph (with a notice when Graphify is missing) and tables stages are scheduled and run. Outside the plan's wording, `runCli` now passes only extensions prettier knows to the `format` stage, which already ran `--ignore-unknown`. No DONE WHEN depends on this. It is documented in `docs/testing.md` § Changed files.
- Test-first audit (`build-tests-green-1-1.md`): `Enforced: true`. Its one gap (TASK 1 `not-green`, `fixable: true`) stands. Already landed: `package-json.test.ts` `generate retains lock settings and skips missing Graphify with a notice`. The tests step's reason was that `bkit:generate` already preserved `LOCAL_STACK_LOCK_WAIT_S` and skipped absent Graphify with its notice. There are no `Taken over`, `Unproven` or `Updated tests` sections.
- `build-decision-1-1.md` is the owner's plan-review acceptance (Q1 A), not an acceptance of any gap here.
- No `bkit-text-ceiling.json` change is in the group diff, and no group 1 task needs one.
- Group 1's Derived Test Matrix rows each map to a TASK 1–3 TEST FIRST case or to TASK 2's "six existing refusal and recovery cases". Its Documentation Updates rows are done. New failure paths log through the existing `ctx.log` / `ctx.emit` diagnostics and the friction row.

## Identified Gaps Log

TASK 1: `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `lower --worktree updates ceilings from unstaged prompt edits without git add` — not-green — Fixable: true
