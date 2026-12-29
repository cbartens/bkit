## Session Prompt — this run's, newer than everything below

/bkit-build #1216 publish=false

## Issue description — oldest

### Narrative

After a fix round, the build checks that the round changed something before it re-runs the check. `.bkit/core/workflows/bkit-build.md` Step 10 sub-step 12 (line 1033 on `dev` at `d5b721694`) and Step 9 sub-step 5 (line 921) run `branches scan-diff --since-step=… --code`. Exit 1 there means "no source file changed", and the build goes to the Decision Pause.

A gap can be in the plan itself, for example a stale `Derived Test Matrix` row, and the fix round is allowed to edit the plan. On #1180 (11 Dec 2026) holistic fix round 2-1 fixed two matrix rows (`Fixed: 2`). The plan is not a source file, so `scan-diff --code` exited 1 and the build paused to ask the owner, although the gaps were fixed.

### Success Criteria

- A fix round whose only change is to the run's plan file, with `Fixed` above 0, goes back to the check instead of the Decision Pause, at both Step 9 sub-step 5 and Step 10 sub-step 12.
- A round that changes nothing, or reports `Fixed: 0`, still goes to the Decision Pause.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The round edits only a file other than the plan that is not source (for example a log) | No progress: Decision Pause, as today |
| The round edits source and the plan | Progress, as today |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| scan-diff --since-step with --paths on the plan file finds a plan-only change | unit | `.bkit/core/engine/commands/workflow/branches.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: A plan edit counts as progress
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Count a change to the run's plan file as progress
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md` Step 9 sub-step 5 and Step 10 sub-step 12: when the `--code` scan exits 1, also scan the plan file (`branches scan-diff --since-step=… --paths=…`), and route to the Decision Pause only when neither changed or `Fixed` is 0
  - **READ:** `scan-diff` in `.bkit/core/engine/commands/workflow/branches.ts`: confirm `--paths` combines with `--since-step`; if it does not, make it do so in this task
  - **DONE WHEN:** the matrix test passes; installed copies re-rendered
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `scan-diff --since-step with --paths on the plan file finds a plan-only change` fails when the plan-only change is not found
<!-- bkit:task 1 end -->
<!-- bkit:group 1 end -->

### Smallest fix

A second scan on the plan path at the two no-progress checks.

### How it was found

Seen on #1180 — Rules: one decision order for all agents, Project Goals break ties, 11 Dec 2026, run under #1094 — Manage: v6.4 milestone.

### References

- #260 — Feature: Coordinate milestone workstreams with /bkit-manage, comment https://github.com/cbartens/bkit/issues/260#issuecomment-7617984866 (Workflow defects found, second row)
- `docs/failures.jsonl` key `build-holistic-plan-only-fix-routes-to-pause`
