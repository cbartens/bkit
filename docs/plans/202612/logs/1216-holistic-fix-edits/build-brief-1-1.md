# Brief: group 1 — A plan edit counts as progress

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

- Group 1: A plan edit counts as progress — this group
  - TASK 1: Count a change to the run's plan file as progress — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Count a change to the run's plan file as progress
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Step 9 sub-step 5 and Step 10 sub-step 12 — when the `--code` scan exits 1, also scan the run's plan file (`branches scan-diff --since-step=… --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"`), and route to the Decision Pause only when neither scan exits 0 or `Fixed` is 0 (other non-zero exits route to Failure Path)
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: Step 9 and Step 10 rows — document that a change to the run's plan file counts as progress alongside `--code`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.test.ts`: add the unit test verifying `scan-diff --since-step` with `--paths` on the plan file finds a plan-only change and does not match a non-plan log-only change
  - **READ:** `scanDiffVerb` in `.bkit/core/engine/commands/workflow/branches.ts`: confirm `--paths` combines with `--since-step`; if it does not, make it do so in this task
  - **READ:** `docs/testing.md`: unit test conventions for `branches.test.ts`
  - **READ:** `docs/architecture.md`: canonical source and mirror rendering rules (`pnpm tsx .bkit/core/engine/cli.ts upgrade`)
  - **DONE WHEN:** `.bkit/core/workflows/bkit-build.md` Step 9 sub-step 5 and Step 10 sub-step 12 scan the run's plan file when `--code` exits 1 and route to Decision Pause only when neither changed or `Fixed` is 0; `.bkit/core/.bkit/workflows.md` Step 9 and Step 10 rows match; the matrix test in `.bkit/core/engine/commands/workflow/branches.test.ts` passes; installed copies are re-rendered
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `scan-diff --since-step with --paths on the plan file finds a plan-only change` fails on a plan-only change not being found

<!-- bkit:task 1 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Build fix-round no-progress check | `.bkit/core/workflows/bkit-build.md` | `git grep -n "scan-diff" .bkit/core/workflows/ .bkit/core/prompts/ .bkit/core/.bkit/` | `.bkit/core/workflows/bkit-build.md` Step 9 sub-step 5 and Step 10 sub-step 12 — currently scan `--code` only | EXTEND | Fall back to `branches scan-diff --since-step=… --file="{STATUS}" --paths="…"` on the run's plan path when `--code` exits 1, and update `.bkit/core/.bkit/workflows.md` and mirrors. |
