# Brief: group 2 — Challenge round 1 findings (tests)

Plan: Count Plan File Edits as Progress in Build Fix Rounds Implementation Plan

## Why and what

### Context

After a fix round in `/bkit-build` (Step 9 sub-step 5 and Step 10 sub-step 12), `bkit branches scan-diff --since-step=… --code` treats any run that edited only the plan file as "no progress" and routes to the Decision Pause, even when the round fixed plan gaps (`Fixed` > 0). Updating both no-progress checks to also scan the run's plan file lets plan-only fixes proceed back to verification while keeping empty rounds, `Fixed: 0` rounds, and log-only rounds routing to the Decision Pause.

### Narrative

After a fix round, the build checks that the round changed something before it re-runs the check. `.bkit/core/workflows/bkit-build.md` Step 10 sub-step 12 (line 1033 on `dev` at `d5b721694`) and Step 9 sub-step 5 (line 921) run `branches scan-diff --since-step=… --code`. Exit 1 there means "no source file changed", and the build goes to the Decision Pause.

A gap can be in the plan itself, for example a stale `Derived Test Matrix` row, and the fix round is allowed to edit the plan. On #1180 (11 Dec 2026) holistic fix round 2-1 fixed two matrix rows (`Fixed: 2`). The plan is not a source file, so `scan-diff --code` exited 1 and the build paused to ask the owner, although the gaps were fixed.

### Success Criteria

- A fix round whose only change is to the run's plan file, with `Fixed` above 0, goes back to the check instead of the Decision Pause, at both Step 9 sub-step 5 and Step 10 sub-step 12.
- A round that changes nothing, or reports `Fixed: 0`, still goes to the Decision Pause.

### Out of Scope

None.

## Where it fits

- Group 1: A plan edit counts as progress — done
  - TASK 1: Count a change to the run's plan file as progress — done
- Group 2: Challenge round 1 findings — this group
  - TASK 2: Step 8 uncommitted tasks tick plan edit leaks into Step 9 plan scan-diff and turns an empty or log-only fix round into false progress — open
  - TASK 3: Step 9 and Step 10 no-progress bash blocks skip the plan fallback under set -e and call exit 0 in a persistent host shell on source edits — open
  - TASK 4: Step 9 and Step 10 no-progress routes swallow exit 2 and exit 23 scan-diff failures into Decision Pause whenever Fixed is 0 — open

## The work

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Step 8 uncommitted tasks tick plan edit leaks into Step 9 plan scan-diff and turns an empty or log-only fix round into false progress
      **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/workflows/bkit-build.md:928` · **Round:** 1
  - **DONE WHEN:** In `.bkit/core/workflows/bkit-build.md` (and rendered mirrors), `bkit tasks tick` is folded into/committed at the Step 8 (`build-plan-verify`) and Step 10 (`build-plan-verify-holistic`) verify step boundary before Step 9 or Step 10 fix rounds run (keeping `branches scan-diff` generic and keeping wording within the existing workflow text ceiling), so uncommitted `[x]` task ticks never leak into Step 9 or Step 10's `--since-step=… --paths` plan diff and an empty or log-only fix round after partial task ticking still routes to Decision Pause.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Step 8 does not leave an uncommitted tasks tick plan edit before Step 9 plan scan-diff` fails on `.bkit/core/workflows/bkit-build.md` running `tasks tick` uncommitted after `steps finish --step=build-plan-verify` (and after `steps finish --step=build-plan-verify-holistic`) before Step 9 / Step 10 scans `--since-step=… --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Step 9 and Step 10 no-progress bash blocks skip the plan fallback under set -e and call exit 0 in a persistent host shell on source edits
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:927` · **Round:** 1
  - **DONE WHEN:** Both Step 9 sub-step 5 (`.bkit/core/workflows/bkit-build.md:925-929`) and Step 10 sub-step 12 (`.bkit/core/workflows/bkit-build.md:1040-1044`) plus rendered mirrors guard `--code`'s non-zero exit (`R=0; ... || R=$?`) so the `--paths` fallback still runs under `set -e`, and use an `if [ "$R" -eq 1 ]; then ...; else (exit "$R"); fi` branch so `R=0` does not call `exit 0` in a persistent or `cwd`-capturing host shell while non-1 errors still propagate their exit status.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build gaps-fix no-progress blocks run the plan fallback under set -e and avoid exiting the host shell on exit 0` fails on executing the Step 9 sub-step 5 and Step 10 sub-step 12 bash fences under `sh -e` (exiting 1 before `--paths` runs when `--code` exits 1) and inside a `cwd`-capturing shell wrapper (exiting early at `exit 0` before post-command `pwd` capture runs when `--code` exits 0)

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Step 9 and Step 10 no-progress routes swallow exit 2 and exit 23 scan-diff failures into Decision Pause whenever Fixed is 0
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:932` · **Round:** 1
  - **DONE WHEN:** In both Step 9 sub-step 5 (`.bkit/core/workflows/bkit-build.md:931-937`) and Step 10 sub-step 12 (`.bkit/core/workflows/bkit-build.md:1046-1052`) plus rendered mirrors, `Route — first match wins:` routes any exit status other than 0 or 1 (such as `cd || exit 2`, usage/placeholder exit 2, or `EXIT_DIFF_FAILED` exit 23) to **Failure Path** before evaluating `VERIFY_FIXED` = 0 or `HOLISTIC_FIXED` = 0, so hard command errors never fall into **Decision Pause**.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build gaps-fix no-progress blocks route non-0 and non-1 exits to Failure Path before Fixed 0` fails on Step 9 sub-step 5 and Step 10 sub-step 12 matching `**If** exit 1 **or** VERIFY_FIXED = 0` / `HOLISTIC_FIXED = 0` ahead of `**Else** → **Failure Path**`

<!-- bkit:task 4 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Step 8 does not leave an uncommitted tasks tick plan edit before Step 9 plan scan-diff | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| build gaps-fix no-progress blocks run the plan fallback under set -e and avoid exiting the host shell on exit 0 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| build gaps-fix no-progress blocks route non-0 and non-1 exits to Failure Path before Fixed 0 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
