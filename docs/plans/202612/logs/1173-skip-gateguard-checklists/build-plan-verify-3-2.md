Verdict: PASS
Failures: 0
Fixable: false
Tasks: 7, 8, 9
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-3-1.md`: `CONCERNS`, one gap (TASK 9, `bkit check` drift after the commit-time formatter rewrapped `.bkit/core/hooks/gateguard-engine.js:444`), `Fixable: true`.
- `build-plan-gaps-remediate-3-1-log.md`: re-ran `pnpm tsx .bkit/core/engine/cli.ts upgrade`; the nine hook mirrors and `.bkit/version` were re-rendered (commit cc46dcb60).

## Notes

- Judged against `build-diff-3-2.md` and `build-brief-3-1.md`; the brief has no `Deviations` section.
- Task 7 is the owner's "Fix now" choice in `build-decision-1-2.md`. `scratchTarget(top, abs, main)` in `.bkit/core/hooks/guardrails-shell.js` keeps a main-checkout target as not scratch except under that checkout's own `tmp/`. `mainCheckout(ctx)` in `.bkit/core/hooks/guardrails-cmd.js` puts the parent of `ctx.guard.commonDir` on the evidence as `main`. `isScratchPath` in `.bkit/core/hooks/gateguard-engine.js` applies the same rule through `editMainCheckout` (the worktree `.git` file, then `commondir`). `editTier` is unchanged, so the edit tools still refuse the first main-checkout write once.
- Task 8: `addWriterWrites` passes `path.join(into, path.basename(src))` to `addEvidenceTarget` for a `cp` / `mv` into an existing folder.
- Task 9: rows :291 and :292 and § GateGuard :414 of `.bkit/core/.bkit/providers.md` carry the change. The only "get nothing" line is the `Shell-as-edit-channel` row (:291), and the shell channel has no one-time refusal to name. The GateGuard row now names the refusal.
- `pnpm tsx .bkit/core/engine/cli.ts check` exited 0 with "0 write(s) would occur" (log `tmp/verify-3-2-check.log`), so the attempt-1 drift gap is closed. It wrote only the gitignored `.bkit/advisories.md`.
- Tests were run once through `bash scripts/ci/bkit-machine-lock.sh run "verify-3-2" --lock tests -- pnpm bkit:test:file` on `guardrails-tiers.test.ts`, `guardrails-parity.integration.test.ts`, `gateguard-parity.integration.test.ts` and `gateguard-dogfood.integration.test.ts`. Result: exit 0, 4 files and 579 tests passed (log `tmp/verify-3-2-tests.log`). That covers the three planned tests of tasks 7 and 8 and the dogfood test named in task 9's `DONE WHEN`.
- Test-first audit `build-tests-green-3-2.md`: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. All three planned tests went red and then passed. The audit has no `Taken over`, `Unproven`, `Updated tests` or `Already landed` sections.
- Each `Derived Test Matrix` row for tasks 7 and 8 is named in its task's `TEST FIRST` and checked by its `DONE WHEN`. The plan has no `Documentation Updates` section. The new hook code logs nothing and returns null on a read error, which matches the hooks' fail-open rule.

## Identified Gaps Log

None
