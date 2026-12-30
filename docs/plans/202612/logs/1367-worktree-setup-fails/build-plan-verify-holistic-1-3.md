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

3 of 3

## Integration Gaps

0. Checked between the groups and with the callers of `install`:

- **Group 3 on groups 1 and 2:** group 3 replaces the `CI=true` repeat of group 1 and the folder check of group 2. The single repeat, its trigger (pnpm's no-terminal error only) and the shared time limit stay. The outcomes that Tasks 3 and 4 ask for now come from pnpm getting no permission, and from the `lstat` of the worktree's own `node_modules`.
- **Setup** (`worktrees.ts`): a link, a missing folder or a failed removal returns the first try's status, which setup turns into exit 5 with `installed: false`. A passing repeat gives exit 0, and a package manager that cannot start still gives exit 6.
- **`tests-base.ts`, both calls:** they get the repeat from `install` and need no change. The replay's 124 still reaches its `replay-timeout` branch, and its own environment is used unchanged for both tries.
- **Shared state:** no `CI` is set anywhere, so the `CI` readers in `runtime.ts` and `checks/before/env.ts` are not affected.
- **Task 2 after group 3:** the manager workaround is gone, and setup does the repair itself in the normal cases.

## Previously Attempted

- Holistic attempt 1 (group 1 only) and attempt 2 (groups 1 and 2): `PASS`, 0 gaps each. Both judged the earlier `CI=true` way, so this attempt judged every task again.
- Groups 1, 2 and 3, attempt 1 each: `PASS`, 0 gaps.
- There are no gap-remediation logs.

## Notes

**Checks run in this step**

- `pnpm bkit:test:file .bkit/core/engine/commands/workflow/worktrees.integration.test.ts` exited 0 with 124 of 124 tests passing. The file has not changed since the group 3 tests commit `fd2917d17`.
- The install code in `dist/commands/workflow/worktrees.js` equals the source once types, comments, whitespace, braces and semicolons are removed. This was compared in memory; nothing was built.

**Tasks**

- **Task 1: satisfied.** One check on stdout plus stderr and one repeat serve both ways of starting pnpm. The log names the rebuild and its reason.
- **Task 2: satisfied.** None of the five `manage` prompts names the error. A search for a neighbouring item found all five files, so the empty result is reliable. The current ledger row reads `CLOSED`.
- **Task 3: satisfied** through Task 5's mechanism. The recorded real run with the workspace file only in the main checkout ended with exit 5 and 17 of 17 entries kept there.
- **Task 4: satisfied.** A linked `node_modules` gets no repeat, and the log says that it is a link. Task 6's test and recorded real run cover it.
- **Task 5: satisfied.** Only the worktree's own real `node_modules` is removed, and the repeat gets the same environment. `purgedFolders` and `rebuildLeaves` are gone from the source, the tests and `dist/`. In `docs/` they remain only in superseded rows of the append-only `docs/deferrals.jsonl` and in this feature's plan and logs.
- **Task 6: satisfied.** The `docs/testing.md` row, the failure row and the three deferral rows describe the new repeat, and all four ledger rows read `CLOSED`.

**Not checked by running**

- The real pnpm runs were not repeated, because this step may not run an install. The evidence is the `NOTE — TASK 6` lines in `build-plan-tasks-3-log.md`: normal project exit 0, normal workspace exit 0, linked root `node_modules` exit 5 with 18 of 18 entries kept.
- No test covers the branch that returns 124 when no time is left after the removal. It was checked by reading, and no planned test asks for it.

**Observation, no gap**

- The task log records that, with a shared lockfile and a package `node_modules` that is a link, the repeated install wrote into the linked folder (2 to 6 entries) and removed nothing. The plan asks that files outside the worktree survive, and they did.

**Test-first audits and decisions**

- The three audits have `Enforced: true`, 0 gaps and 0 unproven tests.
- Already landed (group 1): `reports a failed install with its own exit code, after the worktree is ready`, because `install` already ran once on other errors.
- Taken over from Task 1 by Task 5, as the plan names: `setup exits 5 when the repeated install fails too` and `an install with a time limit repeats once inside the same limit`. Both still assert two calls and their exit status.
- Four tests of the old way were removed, as Task 5 and `build-decision-1-2.md` (owner's answer Q10 A) allow.

**Other**

- Every matrix row has its test in one task. The plan has no `Documentation Updates` section.
- No `bkit-text-ceiling.json` changed, and the plan declares no sensitive-file changes. `DETAILS.md` and `docs/capabilities.md` have only small count changes, and `.bkit/friction.jsonl` gains one engine-written row.

## Identified Gaps Log

None

