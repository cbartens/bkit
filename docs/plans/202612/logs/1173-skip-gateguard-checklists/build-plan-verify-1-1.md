Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5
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

- Mode `Group`, judged against `build-diff-1-1.md` (the changes since group 1 started). No decision records, no earlier verify reports, no remediation logs and no `build-plan-current.md` were present.
- Test-first audit (`build-tests-green-1-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`; all 13 planned tests went red, then green. No `Taken over`, `Unproven`, `Updated tests` or `Already landed` section. The renamed `edit tiers › a write outside the repo is refused once, then runs with no checklist` is task 2's planned test and tightens the old `onceThenRuns(host)` expectation to `[true, false, false, false]` plus empty retry advisories, so it is not loosened.
- Test run (verifier, under `bkit-machine-lock.sh run "verify-1173-g1" --lock tests`, exit 0): `guardrails-tiers.test.ts`, `gateguard-parity.integration.test.ts`, `guardrails-parity.integration.test.ts`, `gateguard-dogfood.integration.test.ts` — 4 files, 576 tests passed, 0 failed, 0 skipped. Log: `/private/tmp/claude-501/s/843882968971/scratchpad/verify-g1-tests.log`.
- Task 1: `editRepoRelative` (shared `{ abs, rel }` resolution), `editRelOutside` and `isScratchPath` exist in `.bkit/core/hooks/gateguard-engine.js`; `editTier` calls the helper. The 4 `scratch › isScratchPath …` tests and the existing `edit tiers ›` tests pass.
- Task 2: `prepareAdvice` returns null for a scratch path before the dedup key; no host file changed. The 5 `TEST FIRST` tests and the rest of `gateguard-parity.integration.test.ts` pass.
- Task 3: `scratchTarget` plus the `st.top && scratchTarget(...)` check sit in `addEvidenceTarget` after the `cwd === null` uncertainty and before the quiet-literal, directory and character checks, as planned; `st.top` comes from `newEvidence` in `guardrails-cmd.js`. All five rendered guardrails bundles carry `realPathOf` and `scratchTarget`. The 4 shell tests and the existing suites pass. Gap logged: the same edit dropped a space in the `addEvidenceTarget` doc comment (unplanned; DONE WHEN still met).
- Task 4: `.bkit/core/.bkit/providers.md` (two guard-table rows, one § GateGuard bullet) and `.bkit/core/.bkit/prompts.md` (GateGuard row) change only in those lines. The shell row's "get nothing" omits the code's "when a git checkout is found" condition; the wording follows what task 4 prescribed, so not logged.
- Task 5: `pnpm tsx .bkit/core/engine/cli.ts check` exited 0 with no drift line (log `/private/tmp/claude-501/s/843882968971/scratchpad/verify-g1-check.log`); dogfood test passed; the rendered mirrors and `.bkit/version` hashes are in the diff; no engine `.ts` changed. The verifier did not repeat `pnpm build` + `node dist/cli.js install --claude` (mandate: no build or install); instead it piped `Write` payloads into the worktree's rendered `.claude/hooks/bkit-gateguard.cjs` from a fresh `git init` folder: `tmp/notes.md` printed nothing, `src/notes.ts` printed "New file". The execute log records the full fresh-install run.
- Process note from the caller: the tests writer appended the task-1 tests to `guardrails-tiers.test.ts` with a shell heredoc instead of the edit tool. The content matches the plan, so no gap.
- No `Documentation Updates` section in the plan; `docs/observability.md` needs nothing (no new error path).

## Identified Gaps Log

TASK 3: `.bkit/core/hooks/guardrails-shell.js` `addEvidenceTarget` doc comment — unplanned edit removed the space after the first sentence ("Add one literal target.`force` skips ..." instead of "Add one literal target. `force` skips ..."); the typo is rendered into all five guardrails mirrors (.claude, .cursor, .codex, .agents/plugins/bkit, .opencode); restore the space in the source and re-render — Fixable: true
