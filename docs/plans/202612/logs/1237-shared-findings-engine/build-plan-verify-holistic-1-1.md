Verdict: CONCERNS
Failures: 4
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 groups verified (Group 1: Tasks 1–3; Group 2: Tasks 4–6, 10; Group 3: Tasks 7–9).

## Integration Gaps

4 integration gaps found (all `Fixable: true`):

1. **Round-2 `bkit review open` missing `--round={CHALLENGE_ROUND}` (Group 1 `review.ts` ↔ Group 3 `bkit-build.md` Step 11, Tasks 3 & 8):** `.bkit/core/workflows/bkit-build.md:1093` invokes `bkit review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --reset-log` for `CHALLENGE_ROUND >= 2` without `--round={CHALLENGE_ROUND}`. Because round 2's `build-challenge` `step-done` row does not exist yet at Step 11 sub-step 3, `latestStepSnapshot` (`review.ts:74-89`) returns round 1 (`snap.round === 1`), `targetRound` (`review.ts:278`) evaluates to `1`, and `if (targetRound >= 2)` (`review.ts:329`) is false — skipping `tryWriteDiffArtifact` and `widenedDiffs` so round-2 reviewers receive `tmp/bkit-diff-{FID}.md` with no code diff at all.
2. **Shared state inconsistency in `bkit review open` for owner-accepted findings and round-2 re-checked findings (Group 1 `review.ts` ↔ Group 2 `challenge.ts`/`summary-findings.ts` ↔ Group 3 `bkit-build.md` Step 11 & Step 15, Tasks 3, 4, 5 & 8):** `.bkit/core/engine/commands/workflow/review.ts:290-303` calls `deriveFindingStatuses` without passing `acceptedKeys`/`acceptedLocations` from `resolveAcceptedFindings` (unlike `challenge.ts:837-898` and `summary-findings.ts:107-125,212-230`), and passes all active checks (including superseded round-1 checks) to `checkStaleEvidence` without excluding findings that already have a fresh non-stale check in `targetRound` (unlike `challenge.ts:876-887`). As a result, owner-accepted findings and findings re-checked in round 2 after a stale round-1 check remain `open`/`unsettledHigh` in `bkit review open`, causing false Step 15 `UNSETTLED` pauses (or headless Failure Path) and leaking accepted findings into round-2 open lists.
3. **`CHECK_HARM` return path corrupts challenge round state and trips second-`validate` guard (Group 2 `decisions.ts`/`step-table.ts` ↔ Group 3 `bkit-build.md` Step 11, Tasks 6 & 8):** After `CHECK_HARM` is answered `Run check` or `Skip check` and finished as `build-decision` with `route: "challenge"`, three defects break resumption: (a) `step-table.ts:360-400` includes `"build-decision"` unconditionally in `CHALLENGE_ROUTES`, so `challengeDone` flips to `true` on the final round (skipping to Step 12 without checking/merging) and `challengeRound` increments prematurely on earlier rounds; (b) `decisions.ts:1602` returns `number: 11, subStep: 1`, re-running challenge subagents from scratch instead of resuming validation/merge; (c) `bkit-build.md:1123` sets `CHALLENGE_VALIDATED = CHALLENGE_ROUND` before opening `CHECK_HARM` at `:1124`, so returning to Step 11 sub-step 5 trips line 1122 (`second validate in one round` → Failure Path).
4. **Step 11 `validate` `bkit review check` contract mismatch (Group 1 `review.ts` ↔ Group 2 `challenge.ts` ↔ Group 3 `bkit-build.md` Step 11, Tasks 3, 4 & 8):** `bkit-build.md:1127` invokes `bkit review check` without `--run` or `--evidence-file`, which exits `26` (`EXIT_INVALID_CHECK`) whenever `--result=rejected` (`review.ts:504-509`) and leaves `evidence.files: []` on every check so `checkStaleEvidence` (`review-findings.ts:659`) and round-2 file widening never trigger; `bkit-build.md:1123-1127` also omits where `{FINDING_ID}`/`{FINDING_KEY}` come from when `challenge merge` (`challenge.ts:944-958`) returns `route: "validate"` without listing finding ids or keys.

## Previously Attempted

- Group 1: `build-plan-verify-1-1.md` (`CONCERNS`, 2 gaps) → `build-plan-gaps-remediate-1-1-log.md` (`PASS`, 2 fixed) → `build-plan-verify-1-2.md` (`PASS`, Tasks `1, 2, 3`).
- Group 2: `build-plan-verify-2-1.md` (`FAIL`, 4 gaps) → `build-plan-gaps-remediate-2-1-log.md` (`PASS`, 3 fixed) → `build-plan-verify-2-2.md` (`FAIL`, 1 `Fixable: false` gap on Task 5) → `build-decision-1-1.md` (owner chose `Fix now` via takeover Task 10) → `build-plan-verify-2-3.md` (`PASS`, Tasks `4, 5, 6, 10`).
- Group 3: `build-plan-verify-3-1.md` (`CONCERNS`, 3 doc-drift gaps on Task 9) → `build-plan-gaps-remediate-3-1-log.md` (`PASS`, 3 fixed) → `build-plan-verify-3-2.md` (`PASS`, Tasks `7, 8, 9`).
- Holistic: First attempt (none previously attempted).

## Notes

- **Diff coverage:** `tmp/bkit-diff-1237-shared-findings-engine.md` reports `partial diff coverage` (`origin/dev...HEAD` has 20,310 diff lines across 124 files; 20 largest files shown, 500 lines each). Compensated by reading full engine, workflow, prompt, test, and doc files directly in the worktree and inspecting `git diff` directly.
- **Ceiling raise (no gap):** Verified via `git diff origin/dev...HEAD -- ':(glob)**/bkit-text-ceiling.json'`: `prompts` raised `84100` → `84192` and `workflows` raised `56204` → `56482`, both with updated `reason` (`"1237: shared findings engine challenge prompts and build workflow validation"`, committed in `3d1fd6355`). Per Step 9, an owner raise with a `reason` change is no gap. Note: when remediating `bkit-build.md` for Integration Gaps 1, 3, and 4, keep wording tight to stay within the `56482` workflow word ceiling.
- **Decision record (`build-decision-1-1.md`):** Checked via `bkit decisions answers` — Q1 (`Verify`) answered `Decide` (`headless`, `assumed: false`); Q2 (`Task 5`) answered `Fix now` (`owner`, `assumed: false`, `fixTask: 10`), creating takeover Task 10.
- **Test-first audits across all 3 groups:**
  - Group 1 (`build-tests-green-1-2.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (21 planned tests across Tasks 1–3).
  - Group 2 (`build-tests-green-2-3.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 1` (17 entries across Tasks 4–6 & 10).
    - **Taken over (no gap):** Task 10 `.bkit/core/engine/commands/workflow/run-facts.test.ts` `"build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS"` (taken over from Task 5; adds only missing required `Step` fields `status: "DONE"`, `parentSha: ""`, `artifacts: []`, preserving both floored `reviewVerdict` assertions).
    - **Unproven (no gap — owner answers at end of build):** Task 5 `.bkit/core/engine/commands/workflow/run-facts.test.ts` `"build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS"` (`vacuous` after Task 10 takeover).
  - Group 3 (`build-tests-green-3-2.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (4 planned tests in Task 8).
- **Mandatory tasks & artifacts check:** All 42 `Derived Test Matrix` rows map to task `DONE WHEN`s and were audited; all 10 `Documentation Updates` rows landed (with Group 3 remediation `bc0a555ca` closing doc-drift); `dist/` was rebuilt in the last engine commit (`3e86028e1`) and host mirrors updated in the last core doc commit (`bc0a555ca`); all 10 tasks (`1–10`) satisfy their per-task `DONE WHEN` criteria.
- **Minor non-blocking observations:** `steps.ts:1671` collects `priorIds` across all active `build-challenge` rows without filtering `r.round < roundNum` (unlike `challenge.ts:804`), and `steps.ts:1697` passes `[bkit-steps]` inside `ctx.log(...)` (double prefix); `bkit-build.md:64,1114` does not hold `fixTaskIds`/`overflowIds` from `challenge merge` (still readable from `challenge merge` stdout).
- **Test/static execution note:** 1-minute host load stayed above 10 (`12.98`–`29.62`) during verification, and holistic verification leaves test execution to the holistic gate; no test or static-check command was run in this step.

## Identified Gaps Log

INTEGRATION: Group 1 (`review.ts`) + Group 3 (`bkit-build.md` Step 11 sub-step 3, Tasks 3 & 8) — `bkit-build.md:1093` invokes `bkit review open --step=build-challenge --file="{STATUS}" --plan=... --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --reset-log` on round 2+ without `--round={CHALLENGE_ROUND}`; before round 2 finishes, `latestStepSnapshot` returns round 1 (`targetRound === 1`), so `review.ts:329` (`if (targetRound >= 2)`) is false and skips `tryWriteDiffArtifact` and `widenedDiffs`, leaving `tmp/bkit-diff-{FID}.md` with no code diff at all — Fixable: true
INTEGRATION: Group 1 (`review.ts`) + Group 2 (`challenge.ts`, `summary-findings.ts`) + Group 3 (`bkit-build.md` Step 11 & Step 15, Tasks 3, 4, 5 & 8) — `review.ts:290-303` omits `resolveAcceptedFindings` (`acceptedKeys`/`acceptedLocations`) and passes all active checks to `checkStaleEvidence` without excluding findings that already have a fresh check in `targetRound` (unlike `challenge.ts:837-898` and `summary-findings.ts:212-230`); owner-accepted findings and findings re-checked in round 2 after a stale round-1 check stay `open`/`unsettledHigh`, causing false Step 15 `UNSETTLED` pauses (or headless Failure Path) and leaking accepted findings into round-2 open lists — Fixable: true
INTEGRATION: Group 2 (`decisions.ts`, `step-table.ts`) + Group 3 (`bkit-build.md` Step 11, Tasks 6 & 8) — `CHECK_HARM` return path breaks across all three files: (1) `step-table.ts:360-400` includes `build-decision` unconditionally in `CHALLENGE_ROUTES`, so finishing `CHECK_HARM` with `route: "challenge"` right after `build-challenge` flips `challengeDone` to `true` on the final round (skipping to Step 12 without checking/merging) and increments `challengeRound` on earlier rounds; (2) `decisions.ts:1602` returns `subStep: 1` (re-running challenge subagents from scratch instead of resuming validation/merge); (3) `bkit-build.md:1123` sets `CHALLENGE_VALIDATED = CHALLENGE_ROUND` before opening `CHECK_HARM` at `:1124`, so returning to Step 11 sub-step 5 trips line 1122 (`second validate in one round` → Failure Path) — Fixable: true
INTEGRATION: Group 1 (`review.ts` `check`) + Group 2 (`challenge.ts`) + Group 3 (`bkit-build.md` Step 11 `validate`, Tasks 3, 4 & 8) — `bkit-build.md:1127` invokes `bkit review check` without `--run` or `--evidence-file`, which exits 26 (`EXIT_INVALID_CHECK`) whenever `--result=rejected` (`review.ts:504-509`) and leaves `evidence.files: []` on every check so `checkStaleEvidence` (`review-findings.ts:659`) and round-2 file widening never trigger; `bkit-build.md:1123-1127` also never names where `{FINDING_ID}`/`{FINDING_KEY}` come from when `challenge merge` (`challenge.ts:944-958`) returns `route: "validate"` without listing finding ids/keys — Fixable: true
