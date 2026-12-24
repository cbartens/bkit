Verdict: PASS
Failures: 0
Fixable: false
Tasks: 38, 39, 40, 41, 42
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 13

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-13-1.md` (attempt 1): `CONCERNS`, 5 fixable gaps (Task 38 fixture rows, Task 38 folder pathspec, Task 39 fixture rows, Task 40 `## Hook Text` entry, Task 40 OpenCode splice); Tasks 41 and 42 satisfied.
- `build-plan-gaps-remediate-13-1-log.md`: gaps 1-4 `DONE`; gap 5 `BLOCKED` on the old parity test, which the owner then changed by hand.
- `build-plan-verify-13-2.md` (attempt 2): `CONCERNS`, 1 fixable gap (Task 40: `.bkit/core/.bkit/providers.md` lines 338 and 355 still said OpenCode omits `guardrails-shell.js`); Tasks 38-42 satisfied.
- `build-plan-gaps-remediate-13-2-log.md`: that gap `DONE`.

## Notes

- Mode `Group`: tasks 38-42 judged against `build-diff-13-3.md` (the changes since group 13 started: hook sources, both `guardrails-tiers` test files, the parity test, both fixture files, `.bkit/instructions.md`, `docs/security.md`, `.bkit/core/.bkit/providers.md` and its rendered `.bkit/providers.md`, the five rendered host guardrails and gateguard hooks).
- Attempt-2 gap (Task 40, `.bkit/core/.bkit/providers.md`): closed. Line 338 now lists `Claude, Codex, Antigravity, Cursor, OpenCode guardrails` for `guardrails-shell.js`; line 355 lists `guardrails-shell.js` among the OpenCode `guardrails` splices and omits only `gateguard-engine.js`. The rendered `.bkit/providers.md` carries the same lines (it differs from the source only in the managed marker). Line 291 (`Shell-as-edit-channel` advisory: "All hosts except OpenCode") and line 471 still hold: the OpenCode plugin returns null for an `edit` verdict (`.bkit/core/.opencode/plugin/bkit-guardrails.js:131-132`), so only the hard denies reach OpenCode.
- Deliverables re-checked in the code: Task 38 `guardPathsUnmerged` and the `pathsUnmerged` callback (`.bkit/core/hooks/guardrails-context.js:207`, `:289`), checked in `rowAtRisk` (`.bkit/core/hooks/guardrails-tiers.js:608`), with `conflicted` / `notConflicted` rows in `tests/fixtures/guard-tiers/lost-work.json`; Task 39 `gh-release-create` and `gh-api-write` rows (`guardrails-tiers.js:327`, `:334`), `ghApiWritesProduction` (`:482`), `ghWrites` / `ghReads` in `tests/fixtures/guard-tiers/production.json`; Task 40 `LIVE_FILE_PATTERNS` (`:1053`) and the `live-file-write` hard deny (`:1190`), `docs/security.md:275` in § Shell-Edit Inspection, `### guardrails-live-file-write` in `.bkit/instructions.md:9710`; Task 41 `flagValueIs` (`:506`); Task 42 `GUARD_FID_RE = /^[a-z0-9][a-z0-9-]*$/` (`guardrails-context.js:7`).
- All five rendered guardrails hooks (`.claude/hooks/bkit-guardrails.cjs`, `.codex/hooks/bkit-guardrails.cjs`, `.cursor/hooks/bkit-guardrails.cjs`, `.agents/plugins/bkit/hooks/bkit-guardrails.cjs`, `.opencode/plugin/bkit-guardrails.js`) hold the same 6 matches for `function shellEditTargets(`, `LIVE_FILE_PATTERNS`, `function guardPathsUnmerged`, `function ghApiWritesProduction` and `live-file-write`.
- Test runs (this verify, each file alone, all exit 0): `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` 37/37; `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` 36/36; `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` 103/103 (79 s); `.bkit/core/engine/tools/instructions-sources.test.ts` 23/23. All five planned `TEST FIRST` tests are in those files and pass.
- Owner-made test change, not a loosened test: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` (around line 623), now `the rendered OpenCode guardrails plugin excludes GateGuard checklists, includes the shell-write guard and checks webfetch against the allowlist`, expecting the `guardrails-shell.js` splice. Not logged as `test-loosened`, not edited.
- Test-first audit `build-tests-green-13-3.md`: `Enforced: true`, `Verdict: PASS`, Gaps 0, Unproven 0; all five tests red then passed; no `Taken over`, `Updated tests` or `Already landed` sections.
- Decision records `build-decision-1-1.md` to `build-decision-1-8.md` (read with `bkit decisions answers`): none accepts a gap in Tasks 38-42 (`build-decision-1-8.md` Q2 "Task 40" has no answer; its Q1 is the headless "Try again").
- `build-plan-current.md`: `Affected: 0`.
- `Derived Test Matrix`: no row belongs to tasks 38-42 (challenge findings). `docs/observability.md`: no logging contract for the guard hook parts applies; `guardPathsUnmerged` has no catch, and a failed `git ls-files` returns not-unmerged through `guardRunGit`.
- Out of scope, not a gap: the diff carries two `docs/decisions.jsonl` rows that switch Task 49 (group 15) from Accept to Fix now; Task 49 is not in this group.
- Carried observation from attempts 1 and 2, not a gap: the `### guardrails-production` `fires:` line in `.bkit/instructions.md` names only `gh pr merge` and `gh release delete`; the checker compares message text only.

## Identified Gaps Log

None

