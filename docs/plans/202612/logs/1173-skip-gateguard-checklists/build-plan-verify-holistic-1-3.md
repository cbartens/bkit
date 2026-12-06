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

3 of 3 (group 1 holds tasks 1-5, group 2 holds task 6, group 3 holds tasks 7-9).

## Integration Gaps

0. The edit-tool side and the shell side apply one rule on real paths. On the edit-tool side, `isScratchPath` is called from `prepareAdvice` (tasks 1, 2 and 7). On the shell side, `scratchTarget` is called from `addEvidenceTarget` (tasks 3 and 7). The rule: a path is scratch when it is the repo-root `tmp` folder or under it, or when it lies outside the repository and outside the main checkout of the same repository, where only that checkout's own `tmp/` is scratch. The edit side finds the main checkout through `editMainCheckout` (the worktree `.git` file, then `commondir`). The shell side takes it from `mainCheckout(ctx)` (the parent of `ctx.guard.commonDir`) and stores it as `st.main` in `newEvidence`. In a plain checkout both sides find no separate main checkout, so groups 1 and 2 behave unchanged. A shell command's per-file checklists still go through `shellTargetBlocks`, then `prepareAdvice`, so the shell evidence (now also carrying task 8's moved file, `path.join(into, path.basename(src))`) and the checklist agree on every target. `editTier`, `editTierAdvice` and `editTierGate` are unchanged, so an outside-repository edit is still refused once. That matches the `.bkit/core/.bkit/providers.md` rows and § GateGuard bullet (tasks 4 and 9) and the `.bkit/core/.bkit/prompts.md` row (task 4). All five gateguard mirrors carry `editMainCheckout`, and all five guardrails mirrors, OpenCode's plugin included, carry `scratchTarget(st.top, abs, st.main)` and `main: mainCheckout(ctx)`.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` (holistic, attempt 1): CONCERNS, 1 gap. Task 3's outside-repository shell case used a path under `os.tmpdir()`. `build-decision-1-1.md` Q1 "Fix now" led to task 6 (group 2), which closed it.
- `build-plan-verify-holistic-1-2.md` (holistic, attempt 2): PASS, tasks 1-6. The challenge round then led to `build-decision-1-2.md` and group 3 (tasks 7-9).
- `build-plan-verify-3-1.md`: CONCERNS, 1 gap (task 9, `bkit check` drift after the commit formatter rewrapped `gateguard-engine.js`). `build-plan-gaps-remediate-3-1-log.md` re-rendered the mirrors, and `build-plan-verify-3-2.md` passed tasks 7-9.

## Notes

- Mode `Holistic`, judged against `tmp/bkit-diff-1173-skip-gateguard-checklists.md`. The full feature diff holds the four hook sources, two test files, two doc sources and their rendered copies, ten hook mirrors, `.bkit/version` hashes and `docs/failures.jsonl` rows.
- Decision records: `build-decision-1-1.md` (Q1 "Fix now", fixTask 6) and `build-decision-1-2.md` (`bkit decisions answers`: status `DECIDED`, Q1 "Fix now — the owner's choice", by `owner`, `assumed: false`, fixTask 7). They directed tasks 6 and 7. Neither accepts a gap.
- Test-first audits: `build-tests-green-1-2.md`, `build-tests-green-2-1.md` and `build-tests-green-3-2.md` all show `Enforced: true`, `Verdict: PASS`, `Gaps: 0` and `Unproven: 0`. There are no `Unproven`, `Updated tests` or `Already landed` sections. Taken over (`build-tests-green-2-1.md`): task 6 took over task 3's test `scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout`. The only change swaps in the literal `/opt/bkit-scratch/notes.ts` and removes no expectation. The test meets task 6's `DONE WHEN` and its matrix row.
- Test run, submitted once through the lock queue as `bash scripts/ci/bkit-machine-lock.sh run "verify-1173-holistic-a3" --lock tests -- pnpm bkit:test:file …`, exit 0. It ran `guardrails-tiers.test.ts`, `gateguard-parity.integration.test.ts`, `guardrails-parity.integration.test.ts` and `gateguard-dogfood.integration.test.ts`: 4 files, 579 tests passed, 0 failed. Log: `tmp/verify-holistic-a3-tests.log`.
- `pnpm tsx .bkit/core/engine/cli.ts check` exited 0 with "0 write(s) would occur", 0 blockers and 14 advisories. Log: `tmp/verify-holistic-a3-check.log`. This satisfies the `bkit check` part of tasks 5 and 9.
- Cross-group behaviour on a real `git worktree add` layout in the scratchpad, using the rendered Claude hooks:
  - Edit tools, run from the worktree: the first `Write` to `<main>/src/a.ts` is refused once, and the retry carries the "New file" checklist (task 7 `DONE WHEN`). `<main>/tmp/notes.md` is refused once, and its retry prints nothing. The worktree's own `tmp/x.md` prints nothing.
  - Shell, run from the worktree: `echo x > ../../src/a.ts` prints the shell-edit advisory. `../../tmp/a.ts`, `tmp/a.ts` and `/opt/bkit-scratch/n.ts` print nothing. `mv tmp/draft.ts src/` prints the advisory naming `src/draft.ts` (task 8).
- Task 5 fresh-consumer check: the mandate rules out builds and installs, so this verifier did not repeat `pnpm build` and `node dist/cli.js install --claude`. Instead it piped `Write` payloads from a fresh `git init` folder into the rendered `.claude/hooks/bkit-gateguard.cjs`: `tmp/notes.md` printed nothing, and `src/notes.ts` printed "New file". `build-plan-tasks-1-log.md` records the full fresh-install run. No engine `.ts` file changed, so `dist/` has nothing to commit.
- Mandatory checks: each of the 17 `Derived Test Matrix` rows maps to one task's `TEST FIRST` test that its `DONE WHEN` covers: rows 1-4 task 1, rows 5-9 task 2, rows 10-13 task 3, row 14 task 6, rows 15-16 task 7 and row 17 task 8. The plan has no `Documentation Updates` section. `docs/observability.md` needs nothing, because the new hook code adds no error path: `editMainCheckout` returns null on a read error, following the hooks' fail-open rule.
- `.bkit/core/.bkit/prompts.md`'s `GateGuard` row does not mention the main-checkout case. It still agrees with the code, because `providers.md` defines the main checkout as not outside the repository. No task required that row to change.

## Identified Gaps Log

None
