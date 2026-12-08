Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

7 of 7 (the plan has 7 groups: Tasks 1-5, 6-10, 11, 12, 13, 14-17 and 18-19).

## Integration Gaps

0. Since attempt 4 (`build-plan-verify-holistic-1-4.md`, PASS at `5c2dd124d`, holistic gate `7d09d635e`) only group 7 changed code: `isTrackedByGit` in `launch.ts` (Task 18) and a leaf-link `lstat` refusal at the top of `writeSentinel` in `branches.ts` (Task 19), with `dist/` rebuilt for both.

- Task 18 sits inside Task 14's `loadBkitEnv` path. Task 14's two `launch.test.ts` tests still pass. `CHANGELOG.md:15`, `.bkit/core/.bkit/providers.md:105` and `docs/security.md:152` say "unless git tracks `.bkit/.env`", which still describes the behaviour.
- Task 19 sits inside the `writeSentinel` / `recordSentinel` path of Tasks 4, 15 and 16. It returns its refusal as the same error text, so the callers' single `sentinelError` emit and log line (Task 16) carry it. Task 4's kept tests still pass: "sync rejects --sentinel resolving outside the repository root ..." and "sync writes --sentinel under a linked folder inside the repository". Both Task 15 tests pass too.
- `CHANGELOG.md:48` and the plan's Edge Cases row (plan line 121) say a link at the marker path is refused.
- The cross-group checks from attempts 3 and 4 still hold. `publishTargetProblem` lives once, in `junit.ts`. `steps.ts` still writes `loosened`. No workflow reads the removed `tests green` `changed` field. `sentinelError` stays an additive field. Task 17's lexer is in every host render.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: CONCERNS, 1 gap. Closed by `build-plan-gaps-remediate-holistic-1-1-log.md`.
- `build-plan-verify-holistic-1-2.md`: PASS, Tasks 1-13.
- `build-plan-verify-holistic-1-3.md`: CONCERNS, 3 integration gaps. Closed by `build-plan-gaps-remediate-holistic-1-3-log.md` (`5c2dd124d`).
- `build-plan-verify-holistic-1-4.md`: PASS, Tasks 1-17, 6 groups. `build-holistic-gate-1-4.md` followed.
- Then came challenge round 2 (`build-challenge-2.md`), decision `build-decision-1-2.md` and group 7. `build-plan-verify-7-1.md` was CONCERNS, with 1 gap: the Edge Cases row. `build-plan-gaps-remediate-7-1-log.md` closed it (`b453f0ae0`), and decision `build-decision-1-3.md` followed.

## Notes

- Judged against HEAD `4d3d5ccc8`. The only uncommitted changes are `status.jsonl` and this report.
- `tmp/bkit-diff-1169-cut-hardening-stops.md` covers only part of the diff. This attempt read its file list and section index. It read the group 7 change with `git diff 7d09d635e HEAD`, covering `launch.ts`, `branches.ts`, `CHANGELOG.md`, `docs/deferrals.jsonl`, `.bkit/friction.jsonl` and the plan.
- Tests run in this verify (2026-12-08, load about 7 to 10). All passed, none was skipped, and none needed a retry:
  - `launch.test.ts`, `launch.integration.test.ts`, `cli.test.ts` and `branches.test.ts`: 4 files, 527 passed. The letter-case test ran, because this disk is case-insensitive.
  - The other test files that import `commands/workflow/branches.ts`: `land.test.ts`, `workflows.test.ts`, `worktrees.integration.test.ts` and `journal.integration.test.ts`. 4 files, 439 passed.
  - Not re-run here: the Task 1-17 test files that import neither changed module. Attempt 4 and `build-holistic-gate-1-4.md` ran them on the same code for those modules.
- Other results:
  - `pnpm tsx .bkit/core/engine/cli.ts check`: exit 0, no drift line.
  - `pnpm bkit:text:ceiling check`: "ok — prompts 79385, workflows 56697".
  - `bash scripts/graphify/bkit-graphify.sh check-at HEAD`: exit 0, "docs/capabilities.md matches a rebuild at 4d3d5ccc8."
  - `dist/commands/launch.js:29` and `dist/commands/workflow/branches.js:2139` carry the group 7 source changes.
- Every `DONE WHEN` removed-name search for Tasks 1-10 was re-run with `git grep`, which also reads hidden folders. They print nothing, except Task 3's three `not.toContain("refusing to traverse symlinked")` assertions in its own `TEST FIRST` tests (`tests.test.ts:1887`, `:1900`, `tests-base.test.ts:741`). The earlier verifies accepted those. Known-hit control: `isTrackedByGit` / `sentinelWriteEscape` / `lexShell` are found in `launch.ts`, `branches.ts`, `shell-lex.js`, `.claude/hooks/bkit-guardrails.cjs` and `dist/commands/launch.js`.
- Not run by this verify: `pnpm build`, the upgrade and `pnpm bkit:gate:static` from Task 10's `DONE WHEN`. This verify builds nothing, and the `Local tests` rule forbids naming a `bkit:gate:*` script. Instead, `bkit check` shows no drift and `dist/` matches the group 7 source.
- `Derived Test Matrix`: every row's test is named in its task's `DONE WHEN` or `TEST FIRST`, and exists in its file. This includes the four group 7 rows (`launch.integration.test.ts:47` and `:62`, `branches.test.ts:3578` and `:4274`).
- Task 19's `docs/security.md` clause asks for wording only "wherever it describes the marker write". `docs/security.md` has no text on the marker write (searched for `sentinel`, `rebase-failed` and `marker`), so the clause has nothing to apply to.
- Decision records:
  - `build-decision-1-1.md` (Task 17) and `build-decision-1-2.md` (Task 19): both answered `B) Fix now` by the owner, not assumed. Tasks 17 and 19 follow those directions.
  - `build-decision-1-3.md`: status `ASSUMED`, and the answer `Accept` is `assumed: true` (assumed, not the owner's acceptance). It accepts the closed Edge Cases row gap of `build-plan-verify-7-1.md`. That row already holds in the plan (line 121), so Task 19 is satisfied in the codebase without relying on the acceptance.
- No test-first audit report was supplied for this attempt, so step 8 does not apply. `build-plan-verify-7-1.md` recorded `build-tests-green-7-1.md` as `Enforced: true`, 0 gaps. The earlier `Unproven` note stands for the owner's end-of-build answer. That note covers the Task 9 / Task 13 gate-capture test, which the owner-directed takeover `7065c4e25` changed after its red.
- New challenge deferral `1169-cut-hardening-stops-challenge-low-bkit-core-engine-commands-launch-ts-37` is a LOW finding that the challenge step routed: git's "dubious ownership" exit 128 reads as untracked. No `DONE WHEN` names it, so it is not a gap.
- `Documentation Updates`: every row is done. The `docs/knowledge.jsonl` and `docs/deferrals.jsonl` rows are Gate 4 ledger follow-ups, not runbook tasks.
- Out-of-scope finds, proposed and not logged as gaps:
  - `.bkit/core/.bkit/workflows.md:857` still says "The marker is a plain write inside the repository, so a `--sentinel` path under a linked folder works", with no word on the leaf-link refusal of Task 19. The line is still true for regular files and linked folders, and no `DONE WHEN` names it. `build-plan-verify-7-1.md` raised the same point.
  - Decision row `1169-shell-guard-drops-exported-git-env-command-tmpdir-and-shred` and plan line 214 still list nested `${...}` scans as dropped, which Task 17 reversed. Attempt 4 raised this; no change since.

## Identified Gaps Log

None
