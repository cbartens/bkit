Verdict: PASS
Failures: 0
Fixable: false
Tasks: 33, 34, 35, 36, 37
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 12

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Mode `Group`: tasks 33-37 judged against `build-diff-12-1.md` (sources `.bkit/core/hooks/guardrails-deny.js`, `guardrails-tiers.js`, `guardrails-context.js`, `.bkit/core/.bkit/providers.md`, the two test files, and the re-rendered host mirrors).
- TASK 33: `parseGit` now records `tree` (`-C` dirs, `--work-tree`, `--git-dir`); `gitTarget` adds the `git worktree remove` path, returns null for `--git-dir` alone, a `GIT_DIR` / `GIT_WORK_TREE` prefix, a variable or a glob; `rowAtRisk` treats a null target as at risk and passes the target to `workAtRisk` / `branchAtRisk`; `hitLocation` judges the target's location through `ctx.targetLocation`. Both TEST FIRST tests pass.
- TASK 34: `pushIsProduction` returns true for `g.args.length <= 1`, `--follow-tags`, and targets `HEAD`, `@`, empty and any `*`; unit and integration tests pass.
- TASK 35: `git-checkout-file` no longer needs `--` and asks `ctx.namesTracked` (`git ls-files`); new rows `git-checkout-force` and `git-switch-force` (no `onlyIn`); `forcedBranchDelete` covers `-D`, `-d -f`, `-df`, `--delete --force`. The plain main-checkout switch keeps refuse-once (asserted in the test).
- TASK 36: the `ledger-write` hard deny now sits at `guardrails-tiers.js:1083-1096`, after the other hard denies and before the production, refuse-once, consumer, secret-read and `limitHit` returns.
- TASK 37: `envSkipsHooks` reads `HUSKY=0`, `GIT_CONFIG_PARAMETERS` and `GIT_CONFIG_KEY_n`; `denyRule` carries an `exported` flag from an earlier `export` into `git commit` / `git push`.
- Fixture clauses in the DONE WHEN of Tasks 33, 34, 35, 37 (`tests/fixtures/guard-tiers/*.json`): the probes sit inline in the two test files instead; the caller states this is known and not a gap for this group.
- Test-first audit `build-tests-green-12-1.md`: `Enforced: true`, 7 tests red then green, Gaps 0, Unproven 0; no `Taken over`, `Updated tests` or `Already landed` sections.
- Test runs (this verify, each file alone): `guardrails-tiers.test.ts` 33/33 passed; `guardrails-tiers.integration.test.ts` 32/32 passed; `guardrails-parity.integration.test.ts` 103/103 passed; `guardrails-cursor.integration.test.ts` 128/128 passed; `guardrails-antigravity.integration.test.ts` 28/28 passed; `install/write.test.ts` 131/131 passed; `audits/repo/dogfood-templates.test.ts` 84/84 passed.
- Gate-routed failure, not a gap (step 6): `.bkit/core/engine/install/shell-permissions.test.ts` fails 4 of 8 tests, each with `classifyShell "git checkout feature-branch": got deny, expected allow`. Cause: Task 35's `gitRuleHits` treats a checkout without `--` as a tracked-path restore when `ctx.namesTracked` is missing, and `verifyShellPermissionParity` (`shell-permissions.ts:473`) loads the hook parts without `guardrails-context.js`, so its context has neither `namesTracked` nor `workAtRisk`, and the row becomes a lost-work hard deny. Only that test calls `verifyShellPermissionParity`; real hooks build their context with `withGuardContext`. This unit test is in `test:coverage:unit`, which `bkit:gate:static-unit` runs, and no DONE WHEN or TEST FIRST names it, so the group gate routes it. Not appended to `docs/failures.jsonl`: the caller limited edits to this report.
- Edge observation, outside the literal DONE WHEN: for a checkout without `--` whose `-C` target is unresolvable (`gitTarget` null), `namesTracked` falls back to the cwd (`guardTargetDir(cwd, null)`), so `git -C "$X" checkout p` from a feature worktree, where `p` is not tracked in the cwd, matches no row. Proposed separately, not logged as a gap.
- Decision records: `build-decision-1-1.md` to `build-decision-1-7.md` hold no answer for Tasks 33-37 (Task 49 accepted by the owner in `build-decision-1-7.md`, not in this group).
- `docs/observability.md`: the only new catch (`guardTargetLocation`) returns null with a reason comment, and the caller keeps the call's own location; no logging contract applies to hook verdict code.
- `Documentation Updates` holds no row for Tasks 33-37; `.bkit/core/.bkit/providers.md` § Guardrails was updated anyway and re-rendered to `.bkit/providers.md`.

## Identified Gaps Log

None
