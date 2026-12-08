Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

6 of 6 (the plan has 6 groups: Tasks 1-5, 6-10, 11, 12, 13 and 14-17).

## Integration Gaps

3, each logged below as `Fixable: true`:

1. Group 6's new engine functions left the capabilities register stale: `pnpm bkit:graph:check` exits 1 at `5a530d0e3`, so Task 10's `DONE WHEN` no longer holds. Task 10 is left off `Tasks` for this.
2. `CHANGELOG.md:28` (Task 6's shell-guard line, kept by Task 10's sweep) still says nested `${...}` scans are no longer read, but Task 17 brought that reading back by owner decision.
3. `CHANGELOG.md:15` and `.bkit/core/.bkit/providers.md:105` (Task 1) still say every `.bkit/.env` key reaches the launched program; neither names Task 14's refusal of a git-tracked `.bkit/.env`.

Otherwise the groups fit together: `publishTargetProblem` lives once in `junit.ts`; `steps.ts` keeps writing `loosened`, which `bkit-build.md` reads; no workflow reads the removed `tests green` `changed` field; `sentinelError` stays an additive field. Task 15's write-time check (`sentinelWriteEscape`) and Task 16's emits sit inside Task 4's `writeSentinel` / `recordSentinel` path, and `CHANGELOG.md:40` and `.bkit/core/.bkit/workflows.md:857` still describe them correctly. Task 17's lexer change is in every host render (`bkit check` exit 0, no drift line), and Task 6's removed-name search still prints nothing.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` (CONCERNS, 1 gap: Task 5's `.bkit/core/.bkit/workflows.md:1833`), closed by `build-plan-gaps-remediate-holistic-1-1-log.md`.
- `build-plan-verify-holistic-1-2.md` (PASS, Tasks 1-13, 5 groups).
- After that came the build challenge (`build-challenge-1.md`, `build-challenge-2.md`), decision `build-decision-1-1.md` and group 6 (Tasks 14-17, `build-plan-verify-6-1.md` PASS).
- Group verifies `build-plan-verify-1-1.md` to `build-plan-verify-5-1.md` closed as the earlier holistic reports recorded.

## Notes

- Judged against the tree at `5a530d0e3`. The only uncommitted changes are the plan's checkboxes and `status.jsonl`. `tmp/bkit-diff-1169-cut-hardening-stops.md` is partial diff coverage (85 files, the 20 largest shown at 500 lines each). Group 6's changes since `78e87a5fa` were read with `git diff 78e87a5fa..HEAD`.
- Tests run in this verify (2026-12-08, load about 9 to 13), all passing, nothing skipped, no retries:
  - `cli.test.ts`, `launch.test.ts`, `guardrails-tiers.test.ts`, `ship-invariants.test.ts`: 4 files, 333 passed.
  - `guardrails-tiers.integration.test.ts`, `guardrails-parity.integration.test.ts`, `guardrails-cursor.integration.test.ts`, `readguard-parity.integration.test.ts`: 4 files, 423 passed (299 s).
  - `branches.test.ts` was not re-run here. `build-plan-verify-6-1.md` ran it at the same code (324 passed), and no code changed since.
- Other results:
  - `pnpm bkit:text:ceiling check`: "ok — prompts 79385, workflows 56697".
  - `pnpm tsx .bkit/core/engine/cli.ts check`: exit 0, no drift line.
  - `pnpm bkit:graph:check`: exit 1 (gap 1). It left `git status` unchanged.
- Every `DONE WHEN` removed-name search for Tasks 1-10 and 17 was re-run with `git grep` (it reads hidden folders that `rg` skips). They print nothing, except Task 3's three `not.toContain("refusing to traverse symlinked")` assertions in its own `TEST FIRST` tests, which the earlier verifies accepted. Known-hit controls: `lexShell` in `shell-lex.js` and `.claude/hooks/bkit-guardrails.cjs`, `sentinelWriteEscape` in `branches.ts` and `dist/commands/workflow/branches.js`, and `isTrackedByGit` in `dist/commands/launch.js`.
- Group 6 `Derived Test Matrix` rows (Tasks 14-17): every named test exists in its file. Task 17's extra forms `: "${OUT:=$(cat .env)}"` and ``BASE="${BASE:-`cat .env`}"`` are covered at `guardrails-tiers.test.ts:379-380`.
- Decision record `build-decision-1-1.md`: the owner answered Q1 (Task 17) `B) Fix now` (not assumed), so Task 17 is the owner's direction. Its fix is what makes `CHANGELOG.md:28` stale (gap 2).
- Challenge deferrals added in this window (`docs/deferrals.jsonl`), not gaps here:
  - `1169-cut-hardening-stops-challenge-low-bkit-core-engine-commands-workflow-tests-base-ts-212`: `sameCaseExact` (`tests-base.ts:210`, the per-report failure match Task 9 keeps) no longer compares `message` / `detail`.
  - `1169-cut-hardening-stops-challenge-low-bkit-core-hooks-guardrails-cmd-js-72`: spaced long wrapper options.
  - Both are LOW challenge findings routed by the challenge step. Neither is named by a `DONE WHEN`, and the per-report match still compares count, name, state, classname and file.
- No test-first audit report was supplied for this attempt, so step 8 does not apply. `build-plan-verify-6-1.md` recorded `build-tests-green-6-1.md` as `Enforced: true`, `Gaps: 0`. The earlier `Unproven` note (the Task 9 / Task 13 gate-capture test, changed after its red by the owner-directed takeover `7065c4e25`) stands for the owner's end-of-build answer.
- Not run: `pnpm build`, the upgrade and `pnpm bkit:gate:static` (this verify builds nothing, and the `Local tests` rule forbids naming a `bkit:gate:*` script).
- `Documentation Updates`: every row is done except where gaps 2 and 3 now contradict the code. The `docs/knowledge.jsonl` and `docs/deferrals.jsonl` rows are Gate 4 ledger follow-ups, not runbook tasks.
- The plan's own Breaking Changes row for Tasks 6 and 7 (plan line 210) also still lists "nested `${...}` scans". That is plan text, which this verify does not edit.

## Identified Gaps Log

INTEGRATION: TASK 10 (group 2) and TASKS 14, 15 (group 6): `pnpm bkit:graph:check` exits 1 with "DRIFT: docs/capabilities.md is not what this tree produces" at `5a530d0e3`, so Task 10's `DONE WHEN` ("`pnpm bkit:graph:check` passes where graphify is installed") no longer holds; the rebuilt register counts `commands` 2199 symbols (committed 2197) and `workflow/branches` 141 (committed 140), the two functions group 6 added (`isTrackedByGit` in `launch.ts`, `sentinelWriteEscape` in `branches.ts`), and also drops the `shared/branches` node and its edge, which no source change in this branch explains (neither `branches.ts` at `78e87a5fa` nor at HEAD imports `shared/branches`); stage the tree, run `pnpm bkit:graph:refresh` and keep the refreshed `docs/capabilities.md` and `DETAILS.md` — Fixable: true
INTEGRATION: TASK 6 / TASK 10 (group 2) and TASK 17 (group 6): `CHANGELOG.md:28` still says the shell guard "stops reading ... nested `${...}` scans", but Task 17 made `lexShell` (`.bkit/core/hooks/shell-lex.js:174-197`) count brace depth inside `${...}` and pass each `$(...)` and backtick body to `subshell` again, so the `[Unreleased]` line describes a restored check as removed (Task 10's "one pass so the `[Unreleased]` lines read as current state"; Success Criterion 5); drop "nested `${...}` scans" from that line and say the guard reads a command inside a `${VAR:-...}` / `${VAR:=...}` default — Fixable: true
INTEGRATION: TASK 1 (group 1) and TASK 14 (group 6): `CHANGELOG.md:15` ("All three launchers pass every `.bkit/.env` key to the program ...") and `.bkit/core/.bkit/providers.md:105` with its render `.bkit/providers.md:105` ("every `.bkit/.env` key reaches the launched program") do not say that Task 14's `loadBkitEnv` (`launch.ts:49-55`) ignores a `.bkit/.env` that git tracks, prints one line and launches with the shell environment and the default binary; only `docs/security.md:152` names it, so the changelog and the provider doc agents read describe a launch that no longer happens for a force-added file; add the tracked-file refusal to both and re-render `.bkit/providers.md` with `pnpm tsx .bkit/core/engine/cli.ts upgrade` — Fixable: true
