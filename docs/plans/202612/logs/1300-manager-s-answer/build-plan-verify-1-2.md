Verdict: CONCERNS
Failures: 4
Fixable: true
Tasks: 2, 4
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

- `build-plan-verify-1-1.md`: FAIL, 3 gaps. Gap 1 (Task 1, the upgrade reaching other worktrees, `Fixable: false`) went to the owner, who answered `Q128 C` (status row `owner-answer` 2026-12-24T23:34:47Z); plan commit a3de724fc revised Task 1 to migrate this checkout only. Gap 2 (Task 3, `pauseProblem` comment) is fixed by `build-plan-gaps-remediate-1-1-log.md`. Gap 3 (Task 3, `decisions.test.ts:5036`) is still open.

## Notes

- Judged against `build-diff-1-2.md` plus the uncommitted working-tree change to `.bkit/core/engine/commands/workflow/open-decision.ts` and `dist/commands/workflow/open-decision.js` (the gap 2 fix, left uncommitted by the manager's `directed-fix` `--commit=none` row). The supplied `build-brief-1-1.md` predates plan commit a3de724fc, so Task 1 is judged against the revised plan text (`docs/plans/202612/1300-manager-s-answer-plan.md` Task 1), which the test-first audit also uses. Brief has no `Deviations`.
- Decision `1300-old-by-values-migrated-on-upgrade` update 3 (owner's Q128 C) is in the main checkout's `docs/decisions.jsonl` (dev commit 3c1cce1ba); this worktree's copy still holds update 2. It settles the three Task 1 gaps, so they are `Fixable: true`.
- Task 1: no code, docs or test change followed the plan revision; `core.ts` still walks `activeRoots`, `docs/migrations.md` still names every live worktree, and the old planned test still asserts the cross-worktree rewrite. The other Task 1 checks hold: `node scripts/gate/bkit-check-dist.mjs --ref=HEAD` exit 0; `git grep -l -E '"by":"(headless|rerun)"' -- 'docs/plans/**/status.jsonl'` prints nothing (same pattern hits `core.integration.test.ts:2383`).
- Task 3: the first DONE WHEN grep now prints nothing (corroborated by the second grep hitting with the same pattern family); the second still prints one line (gap 4).
- Tasks 2 and 4: unchanged since attempt 1, judged satisfied there; this attempt re-ran `decisions.test.ts -t 'route --rerun'` (2 passed) and `open-decision.test.ts` + `core.integration.test.ts -t 'migrateDecisionAnswerBy|automatic Stop|pauseProblem'` (3 passed), under the private TMPDIR.
- Test-first audit `build-tests-green-1-2.md`: `Enforced: true`, `Verdict: CONCERNS`, one gap (`not-green`, `fixable: true`, logged as the third Task 1 gap). Unproven: `.bkit/core/engine/install/modules/core.integration.test.ts` `migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged` (no red recorded; the owner answers it at the end of the build). No Taken over, Updated tests or Already landed sections.
- Decision record `build-decision-1-1.md` (`Q125 A`, plan accepted) accepts no gap.
- No `bkit-text-ceiling.json` change in the diff.

## Identified Gaps Log

TASK 1: `migrateDecisionAnswerBy` in `.bkit/core/engine/install/modules/core.ts` (lines 563-566) still loops `activeRoots(process.cwd())` and rewrites every other live worktree's status logs, and `activeRoots` in `.bkit/core/engine/commands/workflow/plans.ts:495` is still exported and imported by `core.ts:67`; the revised Task 1 (plan commit a3de724fc, owner's Q128 C, decision `1300-old-by-values-migrated-on-upgrade` update 3) says it rewrites `process.cwd()` only, calls neither `activeRoots` nor `git worktree list`, and `activeRoots` stays module-private, so the DONE WHEN "no other worktree's `status.jsonl` changes" fails on the next upgrade — Fixable: true
TASK 1: `docs/migrations.md:38` row `Old decision-answer by values renamed` still says it rewrites "this checkout and every other live worktree (`activeRoots`)" and that other worktrees' logs are "rewritten and logged only"; the revised Task 1 UPDATE asks for "the checkout the upgrade runs in only, with another worktree migrated by its own upgrade" (decision `1300-old-by-values-migrated-on-upgrade`) — Fixable: true
TASK 1: `.bkit/core/engine/install/modules/core.integration.test.ts` `migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged` — not-green: the planned test does not exist (test-first audit `build-tests-green-1-2.md` gap, no red recorded), and the file still holds the superseded planned test `migrateDecisionAnswerBy rewrites the status logs of a linked worktree` (line 2418), which asserts the opposite behaviour and passes today; the tests step takes it over and rewrites it to the revised Derived Test Matrix row under decision `1300-old-by-values-migrated-on-upgrade` — Fixable: true
TASK 3: DONE WHEN grep `git grep -n -E 'by: "(headless|rerun)"|"by":"(headless|rerun)"' -- ':(glob).bkit/core/engine/**/*.test.ts' ...` still prints `.bkit/core/engine/commands/workflow/decisions.test.ts:5036` `expect(lines[0]).not.toContain('"by":"rerun"');` in the planned test `route --rerun records Try again by owner with why rerun`; attempt 1 logged it for the tests step and remediation 1-1 fixed only the `pauseProblem` comment; the tests step rewrites the assertion so it no longer holds the old literal (a parsed `by` check, or rely on the `toContain('"by":"owner"')` line beside it) — Fixable: true
