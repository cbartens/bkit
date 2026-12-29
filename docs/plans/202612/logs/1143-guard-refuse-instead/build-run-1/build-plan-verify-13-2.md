Verdict: CONCERNS
Failures: 1
Fixable: true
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

## Notes

- Mode `Group`: tasks 38-42 judged against `build-diff-13-2.md` (sources, tests, both fixture files, `.bkit/instructions.md`, `docs/security.md`, `.bkit/core/.bkit/providers.md`, and the refreshed host hook mirrors) plus the owner's uncommitted parity-test edit.
- Test runs (this verify, each file alone, all exit 0): `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` 37/37; `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` 36/36; `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` 103/103 (81 s; the matrix loads the real rendered OpenCode plugin, so the new splice loads and the `ghWrites` / `ghReads` rows hold on all five hosts); `.bkit/core/engine/tools/instructions-sources.test.ts` 23/23.
- Attempt-1 gap 1 (Task 38 fixture): closed. `tests/fixtures/guard-tiers/lost-work.json` carries `conflicted` and `notConflicted`, read by `lost work › fixture rows for --theirs/--ours split on the unmerged state of every path under them`.
- Attempt-1 gap 2 (Task 38 folder): closed. `guardPathsUnmerged` (`.bkit/core/hooks/guardrails-context.js`) now needs every tracked path under a pathspec (`ls-files --stage`) to be in the unmerged set (`ls-files -u`); `git checkout --ours -- src/` and `git restore --theirs src/` with `src/b.txt` edited stay hard denies in the test. Task 38 satisfied.
- Attempt-1 gap 3 (Task 39 fixture): closed. `ghWrites` / `ghReads` in `tests/fixtures/guard-tiers/production.json`, an equality test against `GH_WRITES` / `GH_READS`, and both lists in `MATRIX_LISTS`. Task 39 satisfied. Observation carried from attempt 1, not a gap: the `### guardrails-production` `fires:` line in `.bkit/instructions.md` still names only `gh pr merge` and `gh release delete`.
- Attempt-1 gap 4 (Task 40 Hook Text): closed. `### guardrails-live-file-write` is in `.bkit/instructions.md`; `instructions-sources.test.ts` passes.
- Attempt-1 gap 5 (Task 40 OpenCode): closed in code. `.bkit/core/.opencode/plugin/bkit-guardrails.js` splices `guardrails-shell.js`; the rendered `.opencode/plugin/bkit-guardrails.js` holds `shellEditTargets`, `LIVE_FILE_PATTERNS`, `guardPathsUnmerged` and `ghApiWritesProduction`; `classifyShell` reads `shellEditTargets` when it is defined, and the plugin returns null for an `edit` verdict, so ordinary shell writes on OpenCode still run. No test drives a live-file write through the real OpenCode plugin (no fixture row names a live file); the unit test covers the shared parts for every host label. Task 40 DONE WHEN met, so Task 40 is on the `Tasks` line; its one gap below is doc drift from this fix (plan `Documentation Updates`, `.bkit/core/.bkit/providers.md` § Hooks part table).
- Owner-made test change, not a loosened test: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` (around line 623), renamed to `the rendered OpenCode guardrails plugin excludes GateGuard checklists, includes the shell-write guard and checks webfetch against the allowlist`, three assertions flipped to `toContain` (`guardrails-shell.js` in the template, `KNOWN_WRITERS` and `function shellEditTargets(` in the rendered plugin). The owner made and approved it; not logged as `test-loosened`, not edited.
- Extra from the fix round: `edit tiers › the live-file pattern lists of gateguard-engine.js and guardrails-tiers.js are identical` now ties `LIVE_FILE_PATTERNS` to `EDIT_LIVE_PATTERNS`, which answers the attempt-1 drift concern.
- Tasks 41 and 42: code unchanged since attempt 1; planned tests pass. Satisfied.
- Test-first audit `build-tests-green-13-2.md`: `Enforced: true`, `Verdict: PASS`, Gaps 0, Unproven 0; no `Taken over`, `Updated tests` or `Already landed` sections.
- Decision records `build-decision-1-1.md` to `build-decision-1-7.md` (read with `bkit decisions answers`): none answers Tasks 38-42.
- `build-plan-current.md`: `Affected: 0`.
- Known, not gaps (caller): the 4 `.bkit/core/engine/install/shell-permissions.test.ts` failures from group 12 Task 35. The host mirrors in this diff are already refreshed for the group 13 hook changes.
- `Derived Test Matrix`: no row belongs to tasks 38-42. `docs/observability.md`: `guardPathsUnmerged` has no catch; a failed `git ls-files` returns not-unmerged through `guardRunGit`, so the work-at-risk check still runs and no logging contract applies.

## Identified Gaps Log

TASK 40: `.bkit/core/.bkit/providers.md` § Hooks still says the OpenCode guardrails plugin omits `guardrails-shell.js`: line 338 lists the part for "Claude, Codex, Antigravity, Cursor `guardrails`" only, and line 355 says the OpenCode `guardrails` plugin splices its parts "omitting `gateguard-engine.js` and `guardrails-shell.js`"; the gap-5 fix spliced `guardrails-shell.js` into `.bkit/core/.opencode/plugin/bkit-guardrails.js` (rendered `.opencode/plugin/bkit-guardrails.js` now holds `function shellEditTargets(`), and the plan `Documentation Updates` row for `.bkit/core/.bkit/providers.md` names § Hooks part table. Fix: add OpenCode `guardrails` to the line 338 host list and move `guardrails-shell.js` from the omitted list into the spliced list on line 355 — Fixable: true
