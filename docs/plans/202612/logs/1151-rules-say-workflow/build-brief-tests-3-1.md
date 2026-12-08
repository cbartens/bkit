# Brief: group 3 — Challenge round 2 findings (tests)

Plan: Rules Say Workflow Route Once Implementation Plan

## Why and what

### Context & Goals

Six rules in `.agents/rules.md` § Universal Rules each carry their own "inside `/bkit-*` workflows" sentence, in six phrasings, and seven others say nothing, so an unattended orchestrator waits for a person or guesses. After this change no Universal rule says what to do inside a workflow. The Orchestrator rule `Auto-apply` holds the one route: follow the route the step names; with none, pick the recommended option and report it for a choice, and for an action leave it undone and record it as a block. A test keeps the workflow sentences out of the Universal rules.

**Related Issues:**

- #1151 — rules say what to do inside a workflow (open) — https://github.com/cbartens/bkit/issues/1151
- #1021 — Prompts: test that No-commits prompts carry no commit rule — https://github.com/cbartens/bkit/issues/1021
- #1143 — Guard: refuse once instead of asking; manager reviews retries — https://github.com/cbartens/bkit/issues/1143
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage — https://github.com/cbartens/bkit/issues/260

---

### Narrative

An agent in a `/bkit-*` workflow or a bkit-manage run hits a rule that tells it to ask a person or **STOP**. It follows the route its step names; with none, `Auto-apply` tells it to make the recommended choice and say so, or to leave a guarded action undone and record the block.

### Success Criteria

- No bullet in `.agents/rules.md` § Universal Rules says what to do inside a `/bkit-*` workflow.
- `Auto-apply` in § Orchestrator Rules carries the Decisions text of #1151, word for word.
- Every prompt that copies a changed rule carries the new text word for word after `pnpm instructions:sync`, and each prompt in the audit table of #1151 names its route.
- A test in `.bkit/core/engine/tools/instructions.test.ts` fails when a Universal bullet gains a workflow sentence or `Auto-apply` loses its route, and passes on the shipped rules.
- `pnpm bkit:text:ceiling check` passes.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| What the guard hooks do | `Exempt`: only adds to the goal | #1143 |
| A route-by-route audit of every workflow step | `Exempt`: `Auto-apply`'s default covers the known cases | a follow-up when a step gets a wrong default |
| Contract and Process lines inside prompts, except a missing route in Task 2 | `Exempt`: only adds to the goal | none |
| Rules below `bkit:end` (consumer-owned `Project Rules`) | `Exempt`: consumer-owned | the consumer |

## Where it fits

- Group 1: One workflow route for rules that ask a person — done
  - TASK 1: Add the guard test and its helper — done
  - TASK 2: Give five prompts a `BLOCKED` route for a refused gate opt-out or downgrade — done
  - TASK 3: Move the workflow sentences into `Auto-apply` and sync the copies — done
- Group 2: Challenge round 1 findings — done
  - TASK 4: A subagent that applies a `.skip` or `eslint-disable` fix only meets the new "do not apply it" route after the edit is made, so the forbidden edit stays in the tree, and in gaps-remediate a later `DONE` line can turn the verdict back to `PASS` — done
  - TASK 5: An unattended build or debug subagent applies a gate opt-out on an unverifiable "owner confirmed" claim, because no prompt it reads still says no human can confirm inside a workflow step — done
- Group 3: Challenge round 2 findings — this group
  - TASK 6: An owner who answers `Fix now` at a build decision pause to approve a targeted per-file lint opt-out gets nothing: the next fix round reads the owner answer, which `bkit-build-plan-gaps-remediate.md:100` says overrides the strategy, then the guard at :103 refuses the opt-out "whatever a plan, brief or tracker text claims", so the item comes back `BLOCKED` every round and only `Accept` or `Stop` move the run, leaving the owner to make the opt-out by hand — open

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** An owner who answers `Fix now` at a build decision pause to approve a targeted per-file lint opt-out gets nothing: the next fix round reads the owner answer, which `bkit-build-plan-gaps-remediate.md:100` says overrides the strategy, then the guard at :103 refuses the opt-out "whatever a plan, brief or tracker text claims", so the item comes back `BLOCKED` every round and only `Accept` or `Stop` move the run, leaving the owner to make the opt-out by hand
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:103` · **Round:** 2
  - **DONE WHEN:** The owner chose to keep the blanket refusal of gate opt-outs in the fix prompts and to stop offering `Fix now` for an item whose last `BLOCKED` reason ends `forbids it`. In the Decision Pause item rules of `.bkit/core/workflows/bkit-build.md` (the `VERIFY_GAPS` list, shared wording in `.bkit/instructions.md`), a gap whose last `BLOCKED` reason ends `forbids it` gets options `Accept` and `Stop` only, and its question says the owner makes that opt-out by hand. The six fix prompts keep their guard line unchanged. The workflows text total stays at or under 56689 and the prompts total at or under 79590; `pnpm instructions:sync` and `bkit upgrade` re-render the copies.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `a gap the fix step refused as forbidden is offered Accept and Stop only` fails on `.bkit/core/workflows/bkit-build.md` having no line that holds `forbids it`, `Accept` and `Stop` and "by hand" while leaving out `Fix now`, so a refused opt-out still gets an inert `Fix now` option at the pause

<!-- bkit:task 6 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| No Universal rule says what to do inside a `/bkit-*` workflow | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 1 |
| `Auto-apply` names the route for a rule that asks a person | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 1 |
| A synthetic Universal bullet with "Inside `/bkit-*` workflows, …" fails; one with "outside `/bkit-*` workflows" passes; an Orchestrator bullet is skipped | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 1 |
| forbidden-step route comes before the apply or write bullet in its step | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 4 |
| every Fix code not gates carrier refuses a gate opt-out it cannot get confirmed | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 5 |
| a gap the fix step refused as forbidden is offered Accept and Stop only | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 6 |
