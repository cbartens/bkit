Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 7, 8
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

None

## Notes

- Judged against `build-diff-3-1.md` (commit 6bf296976, plan-execute group 3 attempt 1) and `build-brief-3-1.md`; no `Deviations` section.
- Task 7 is the owner's fix choice in `build-decision-1-2.md` (`bkit decisions answers`: Q1 "Fix now", by owner, `assumed: false`). `scratchTarget(top, abs, main)` in `.bkit/core/hooks/guardrails-shell.js` keeps a main-checkout target as not scratch except under the main checkout's own `tmp/`; `mainCheckout(ctx)` in `.bkit/core/hooks/guardrails-cmd.js` reads `ctx.guard.commonDir` (absolute, from `git rev-parse --path-format=absolute --git-common-dir` in `guardrails-context.js:23`) into `newEvidence`. `isScratchPath` in `.bkit/core/hooks/gateguard-engine.js` applies the same rule through `editMainCheckout` (worktree `.git` file → `commondir`). `editTier` is unchanged, so the edit tools' first main-checkout write from a worktree is still `refuse-once`, and the retry now carries the checklist because `isScratchPath` is false there.
- Task 8: `addWriterWrites` passes `path.join(into, path.basename(src))` to `addEvidenceTarget` for a `cp` / `mv` into an existing folder.
- Tests run once with `pnpm bkit:test:file` on `guardrails-tiers.test.ts`, `guardrails-parity.integration.test.ts`, `gateguard-parity.integration.test.ts` and `gateguard-dogfood.integration.test.ts`: exit 0, 4 files, 579 tests passed (log `tmp/verify-3-1-tests.log`).
- Test-first audit `build-tests-green-3-1.md`: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`; all three planned tests red then passed. No `Taken over`, `Unproven`, `Updated tests` or `Already landed` sections.
- Derived Test Matrix rows for tasks 7 and 8 are each named in their task's `TEST FIRST` and checked by its `DONE WHEN`. The plan has no `Documentation Updates` section. The new code logs nothing; `editMainCheckout` returns null on a read error, matching the hooks' fail-open rule.
- Task 9: `.bkit/core/.bkit/providers.md` rows :291 and :292 and § GateGuard :414 carry the change, and no line says an outside-repository file "gets nothing" (the one "get nothing" is the shell row, which has no refusal). `gateguard-dogfood.integration.test.ts` passes. `bkit check` fails: see the gap.
- `pnpm tsx .bkit/core/engine/cli.ts check` exits 1, "10 write(s) would occur — DRIFT DETECTED" (log `tmp/verify-3-1-check.log`): the nine gateguard/guardrails mirrors in `.claude/hooks/`, `.cursor/hooks/`, `.codex/hooks/`, `.agents/plugins/bkit/hooks/` and `.opencode/plugin/bkit-gateguard.js`, plus `.bkit/version`. Cause: the committed source `.bkit/core/hooks/gateguard-engine.js:444` wraps `const common = path.resolve(` over four lines, while every mirror carries it on one 102-character line (`.claude/hooks/bkit-gateguard.cjs:588`), so the commit-time formatter rewrapped the source after the upgrade rendered the mirrors. The execute log's "bkit check exit 0" was true before the commit. Recorded in `docs/failures.jsonl` as `commit-format-hook-rewraps-hook-source-after-mirror-render-leaving-check-drift`.

## Identified Gaps Log

TASK 9: `bkit check` reports drift (exit 1, 10 writes): the hook mirrors carry the one-line `const common = path.resolve(admin, ...)` while the committed `.bkit/core/hooks/gateguard-engine.js:444` is wrapped; re-run `pnpm tsx .bkit/core/engine/cli.ts upgrade` and commit the re-rendered mirrors and `.bkit/version` — Fixable: true
