Verdict: FAIL
Failures: 1
Fixable: false
Tasks: none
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

None

## Notes

- TASK 1 is not satisfied. The build log line for it is `BLOCKED`, and a `BLOCKED` line never satisfies a `DONE WHEN`. No `build-decision-*.md` record, earlier verify report or remediation log exists for group 1, so nothing accepts the gap.
- The one unmet part of `DONE WHEN`: the bullet must name `scripts/gate/bkit-text-ceiling.json`, but it names only `bkit-text-ceiling.json`. The full path fails the shipped-prompt guard in `.bkit/core/engine/audits/templates/template-path-refs.test.ts`. That guard treats `scripts/` as a folder holding only templates, and `bkit-text-ceiling.json` is not under `.bkit/templates/`, so only the bare name passes. There are two ways to close the gap: loosen the guard with an `ALLOWED` row, or change the `DONE WHEN` wording. Neither is in the plan, so the owner decides, and the gap is `Fixable: false`.
- Every other part of `DONE WHEN` holds, checked live in the worktree:
  - The bullet sits in step 9 at line 105, after the decision-record bullets. It names `reason`, the lowered-ceiling case and the case where the file is unchanged but a task needs a raise.
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, the dry run of `instructions:sync`, exits 0 with no output, so `.bkit/instructions.md` matches the prompt.
  - `pnpm bkit:text:ceiling check` prints `ok — prompts 84100, workflows 56337` and exits 0.
  - The prompts ceiling went from 84102 to 84100 and its `reason` is unchanged. That is a `lower`, which agents may run, not the owner-only `update`.
  - `node dist/cli.js check` exits 0 with no drift finding. The `.claude`, `.cursor`, `.opencode`, `.codex` and `.agents/plugins` copies all carry the new bullet.
- Test-first audit (`build-tests-green-1-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. It has no `Taken over`, `Updated tests` or `Already landed` sections. The plan's `Derived Test Matrix` row for TASK 1 is `n/a` (agent-read wording), and every `Documentation Updates` row says `None`.
- Words cut to make room for the bullet: the reason clauses in steps 4, 6, 7 and 8, the wording in step 8's `Taken over` and `Already landed` lines, and step 10's `Loosened` format. Step 10 now points to the header line, which still shows the format. No rule was dropped.
- Diff contents outside the task's fields:
  - The `.bkit/instructions.md` diff also changes the `Close squash` row (the `engine-call` rows exception). That row comes from the mandated `instructions:sync`, which picked up workflow text already on the branch; the task did not write it.
  - `DETAILS.md` and `docs/capabilities.md` change only their symbol counts, which the graph refresh regenerates.
- Out of scope, raised as a proposal: the new bullet sits in a shipped prompt but names a file that exists only in the bkit repo (`scripts/gate/bkit-text-ceiling.json` is not a template). In a consumer repo the bullet never applies.

## Identified Gaps Log

TASK 1: Tell the verifier the ceiling file is the owner's record — DONE WHEN unmet: the step 9 bullet in `.bkit/core/prompts/bkit-build-plan-verify.md` (line 105) names `bkit-text-ceiling.json`, not `scripts/gate/bkit-text-ceiling.json`, because `.bkit/core/engine/audits/templates/template-path-refs.test.ts` fails any shipped prompt line naming the template folder `scripts/`; closing it needs a choice the plan does not make (add a narrow `ALLOWED` row in that guard test for this line, or accept the bare file name and amend the DONE WHEN) — Fixable: false
