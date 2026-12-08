Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: none
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 4

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Judged against `build-brief-4-2.md` (the current brief, which replaces 4-1's rename plan with takeovers that keep their exact names) and the group diff `build-diff-4-1.md`.
- Code holds the owner's direction (`build-decision-1-3.md`, Q1 = Fix now): `isScratchPath` in `.bkit/core/hooks/gateguard-engine.js` and `scratchTarget` in `.bkit/core/hooks/guardrails-shell.js` treat only the repo-root `tmp/` and `os.tmpdir()`, `/tmp`, `/private/tmp` (real paths) as scratch. `editMainCheckout`, `mainCheckout` and the `main` evidence field are gone. The remaining `mainCheckout` text hits (`LOST_WORK.mainCheckout`, `mainCheckoutRoot`) are different things with the same name. `git grep -n commondir -- .bkit/core/hooks/` is empty at HEAD and at `d437ec4c5`. Every rendered mirror (`.claude/`, `.cursor/`, `.codex/`, `.agents/plugins/bkit/`, `.opencode/plugin/`) carries the change and imports `node:os`.
- Ran `pnpm exec vitest run` on `guardrails-tiers.test.ts`, `guardrails-parity.integration.test.ts`, `gateguard-parity.integration.test.ts` and `gateguard-dogfood.integration.test.ts`: 4 files, 584 tests passed, exit 0 (log `tmp/verify-4-1/tests.log`). All 8 planned tests exist under their planned names and ran. `pnpm tsx .bkit/core/engine/cli.ts check`: "0 write(s) would occur", exit 0 (log `tmp/verify-4-1/check.log`).
- Test-first audit `build-tests-green-4-1.md`: Enforced true, 0 gaps, 0 unproven, no Updated tests and no Already landed section.
- Taken over, judged against task 10's DONE WHEN and its matrix rows 84-86. All three match the brief and are no gap:
  - `scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/` (from task 7) now asserts false for the main checkout's `tmp/`, with `linkedWorktree` built by `rootTmpFixture`. Its name still says "true". That is accepted by brief 4-2 (rename in one commit after the workflow's last step) and recorded as `takeover-cannot-rename-earlier-planned-test` in `docs/failures.jsonl`. Follow-up: rename it after the workflow.
  - `scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout` (from task 6): the outside target is now under `os.tmpdir()`. The `/opt/bkit-scratch/notes.ts` case moved to the new outside-temp test.
  - `scratch › isScratchPath is true for a path outside the repository` (from task 1): the absolute and relative outside paths are now under `os.tmpdir()`.
- The parity test `edit tiers › a write outside the repo is refused once, then runs with no checklist` keeps its committed name and lines (brief 4-2 dropped 4-1's rename). Its folder is under `os.tmpdir()`, so it still proves the temp-folder case. Its name and matrix row 70 now describe only that case. This is advisory and not a gap.
- The new parity test expects `onceThenRuns(host)` (Antigravity also blocks the retry with the checklist as a deny), as the brief requires.
- Task 10 is left off `Tasks` because of one missing component: the `prompts.md` GateGuard row still states the old scratch rule (see the log).
- Observability: the change adds no error path, so `docs/observability.md` adds nothing here. The plan has no `Documentation Updates` section.
- Decision records read: `build-decision-1-1.md`, `build-decision-1-2.md` and `build-decision-1-3.md`. None accepts the gap below.

## Identified Gaps Log

Gap count: 1
TASK 10: `.bkit/core/.bkit/prompts.md:448` (rendered `.bkit/prompts.md:448`) — missing-component: the `GateGuard` row in § Hook-injected text still says "a file under the repo-root `tmp/` or outside the repository gets no checklist", which task 10's rule makes false; the plan (§ Open Questions & Assumptions, `prompts.md` row; Success Criteria, `.bkit/prompts.md` states which paths get no checklist) says this row states the same trigger and changes with it. Reword it to match `.bkit/core/.bkit/providers.md:292` (only the repo-root `tmp/` or a system temp folder gets no checklist; any other path outside the repository keeps it), then re-render with `pnpm tsx .bkit/core/engine/cli.ts upgrade` and confirm `bkit check` reports 0 writes — Fixable: true
