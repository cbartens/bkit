Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

9 of 9 groups verified (Groups 1–9, Tasks 1–28; plan group count: 9).

## Integration Gaps

1 integration gap:

- **The verify prompt still rejects the manager approvals that the `dev` merge brought in (Group 1, TASK 3, against `dev` commit `3d056d275`):**
  - `dev` now lets the manager answer `Fix now` on a sensitive-file edit when it carries out an earlier owner decision and records `words` and `evidence` (decision `manager-approves-edits-carrying-out-owner-decision`, `decided.by: owner`).
  - The merge carried that route into `bkit-build-plan-tasks.md:106`, `bkit-build-plan-gaps-remediate.md:111` and Step 14 (`bkit-build.md:1252`).
  - `bkit-build-plan-verify.md:109` kept this feature's sentence: `Owner PLAN_REVIEW Accept (...) authorises sensitive-file changes; reject unlisted, widened, generic or non-owner claims.` The prompt names the manager route nowhere, so a verifier in Step 8 or 10 that reads the sentence literally logs a gap on an allowed edit. The fixer then finds nothing to fix, and the loop ends in a pause.
  - This comes from reading the merged text. No run has shown it, and no test covers it.
  - The smallest fix is to limit the rejection to `PLAN_REVIEW` claims. The prompt word count is exactly at its ceiling (89819), so an added word needs one removed.

## Previously Attempted

- Holistic: `build-plan-verify-holistic-2-1.md` (`CONCERNS`, multi-line list truncation, fixed in `build-plan-gaps-remediate-holistic-2-1-log.md`), `-2-2.md` (`PASS`, 1 group), `-2-3.md` (`PASS`, 6 groups), `-2-4.md` (`PASS`, 9 groups, before `dev` was merged).
- Group: the latest report of each group is `PASS`, except Group 3 (`build-plan-verify-3-2.md`, TASK 12, closed by TASK 18) and Group 8 (`build-plan-verify-8-1.md`, TASK 24, closed by TASK 28).

## Notes

- Full holistic review at HEAD `c144575ad`, after `dev` (`24e3c6348`) was merged in `fb2dc7ed7`. No retained evidence was used.
- **Merge check:** the feature's changes were compared before (`32eaf44fe`) and after the merge.
  - Every planned test block is unchanged; `open-decision.test.ts` differs by one import line only.
  - `whoMayAnswer` tests a `PLAN_REVIEW` with listed or unticked sensitive changes before the manager carried-out route. A probe of `dist/` with `words` and `evidence` supplied still returned `owner`.
  - `decisions answers` reads the items with the plain reader and `approvedSensitive` with the checkout-contained reader, as `merge-dev-1.md` records.
- **Tasks:** all 28 meet their `DONE WHEN`. All 34 `TEST FIRST` tests exist under their planned names, and the files holding them pass. The gap above is between prompts and leaves TASK 3's own `DONE WHEN` met.
- **Test-first audits** (from the group reports and the green reports they cite; not re-run): Group 3's TASK 12 gap was closed by TASK 18.
  - Already landed: TASK 15 (by TASK 14), TASK 16 (by TASK 7) and TASK 26 (by TASK 21).
  - Taken over: TASK 17 (from TASK 4), TASK 18 (from TASK 12) and TASK 28 (from TASK 2). No expectation was loosened.
  - Unproven: none.
- **Decision records:** `build-decision-2-1.md` to `-2-6.md` are all `DECIDED` with `approvedSensitive: null`, which matches this plan's `Sensitive-file changes: None.` None of them accepts the gap above.
- **Word ceilings:** `bkit-text-ceiling.json` does not differ from `dev`.
- **Docs:** both `Documentation Updates` rows that need a change are done (`docs/testing.md`, `.bkit/core/.bkit/workflows.md`).
- **Not gaps, for the owner or a later change:**
  - `bkit-build-plan-tests.md:96` accepts `Fix now` by `owner` only. `merge-dev-1.md` records this as deliberate, and on `dev` that prompt had no exemption at all, so nothing regressed. A manager-approved edit made by a test still blocks there.
  - In `.bkit/core/.bkit/workflows.md`, the `ask:build.plan` row (line 1150) and the `build.plan` row (line 1045) do not mention the owner-only case for listed sensitive changes, and the `prompt:sensitive-file-fix-now` row (line 1164) does not list `bkit-build-plan-tests.md`. Lines 997 and 1039 describe the behaviour correctly.
  - A new build run moves earlier `build-*` files into `build-run-{n}/`. `plans summary` and the build steps both read the top level only, so a new run asks again and no approval is lost silently.
- **Fresh checks, all exit 0:**
  - Unit (Vitest), 13 files, 1678/1678: `plan-blocks`, `plans`, `context`, `open-decision`, `decisions`, `step-table`, `summary`, `sensitive-files`, `workflow-shape`, `ask-point-authority`, `counter-prose-audit`, `question-option-format`, `instructions`.
  - Integration: `workflows.integration.test.ts` 23/23. Render: `hosts`, `trackers`, `parts` 274/274. Harvest: `bkit-harvest.test.mjs` 90/90.
  - Static: `pnpm typecheck`; `pnpm bkit:text:ceiling check` (rules 5945, prompts 89819, workflows 58973); `pnpm bkit:check:dist`; `node dist/cli.js check` (0 writes); the instructions report (no drift); `pnpm bkit:graph:check`; `pnpm bkit:lint:prose` (0 errors, 3 warnings); `tests plan-check` (0 problems, 0 existence findings).
  - Not run: the full holistic gate, which the workflow runs separately.

## Identified Gaps Log

INTEGRATION: Group 1 (TASK 3) `.bkit/core/prompts/bkit-build-plan-verify.md:109` tells the verifier that owner `PLAN_REVIEW` `Accept` authorises sensitive-file changes and to `reject unlisted, widened, generic or non-owner claims`, while the merged `.bkit/core/prompts/bkit-build-plan-tasks.md:106`, `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:111` and `.bkit/core/workflows/bkit-build.md:1252` (Step 14) accept a `Fix now` by `manager` with `words` and `evidence`; Steps 8 and 10 can so reject the edit Steps 7, 9 and 14 were allowed to make. Limit the rejection to `PLAN_REVIEW` claims or name the `Fix now` routes, sync `.bkit/instructions.md`, the snapshot and the mirrors, and stay within the 89819 prompt ceiling; decision `manager-approves-edits-carrying-out-owner-decision` settles it — Fixable: true
