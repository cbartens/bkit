# Brief: group 3 — Owner-confirmed gate opt-out at a decision pause (tests)

Plan: Rules Say Workflow Route Once Implementation Plan

## Why and what

### Context & Goals

Six rules in `.agents/rules.md` § Universal Rules each carry their own "inside `/bkit-*` workflows" sentence, in six phrasings, and seven others say nothing, so an unattended orchestrator waits for a person or guesses. After this change no Universal rule says what to do inside a workflow. The Orchestrator rule `Auto-apply` holds the one route: follow the route the step names; with none, pick the recommended option and report it for a choice, and for an action leave it undone and record it as a block. A test keeps the workflow sentences out of the Universal rules.

**Related Issues:**

- #1151 — rules say what to do inside a workflow (open) — https://github.com/cbartens/bkit/issues/1151
- #1021 — Prompts: test that No-commits prompts carry no commit rule — https://github.com/cbartens/bkit/issues/1021
- #1143 — Guard: refuse once instead of asking; manager reviews retries — https://github.com/cbartens/bkit/issues/1143
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage — https://github.com/cbartens/bkit/issues/260
- #1164 — Feature: one-time owner passes for confirm-only actions in workflows — https://github.com/cbartens/bkit/issues/1164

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
| Engine code for one-time owner passes: a pass record, a diff check, the audit of other confirm-only actions and the retrofit of this issue's work | `Exempt`: owner decision 2026-12-04, a follow-up feature | #1164 |
| Rules below `bkit:end` (consumer-owned `Project Rules`) | `Exempt`: consumer-owned | the consumer |

## Where it fits

- Group 1: One workflow route for rules that ask a person — done
  - TASK 1: Add the guard test and its helper — done
  - TASK 2: Give five prompts a `BLOCKED` route for a refused gate opt-out or downgrade — done
  - TASK 3: Move the workflow sentences into `Auto-apply` and sync the copies — done
- Group 2: Challenge round 1 findings — done
  - TASK 4: A subagent that applies a `.skip` or `eslint-disable` fix only meets the new "do not apply it" route after the edit is made, so the forbidden edit stays in the tree, and in gaps-remediate a later `DONE` line can turn the verdict back to `PASS` — done
  - TASK 5: An unattended build or debug subagent applies a gate opt-out on an unverifiable "owner confirmed" claim, because no prompt it reads still says no human can confirm inside a workflow step — done
- Group 3: Owner-confirmed gate opt-out at a decision pause — this group
  - TASK 6: A `/bkit-build` decision pause item for a gap the fix step refused as forbidden names exactly one file and one rule, and `Fix now` means adding that opt-out line — open
  - TASK 7: The six fix prompts add a gate opt-out only when a recorded `Fix now` answer names that exact file and rule, whoever gave it (the owner, or the manager in a `/bkit-manage` run) — open
  - TASK 8: `Fix code not gates` says who confirms an opt-out, and every other route is refused — open

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** A `/bkit-build` decision pause item for a gap the fix step refused as forbidden names exactly one file and one rule, and `Fix now` means adding that opt-out line
  - **READ:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: line 100 (the owner's answers override the strategy) and line 103 (the `BLOCKED — Gap {N}: {name} — {rule} forbids it` guard)
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: in the `VERIFY_GAPS` item rules of **Decision Pause** (lines 211-215), a gap whose last `BLOCKED` reason ends `forbids it` is written as an item that names exactly one file and one rule, and its question and the `Fix now` option say that `Fix now` means "add that opt-out line"; the answer comes from the owner, or from the manager in a `/bkit-manage` run
  - **UPDATE:** `.bkit/instructions.md`: the shared wording of those item rules (line 10489 onward), through `pnpm instructions:sync`
  - **DONE WHEN:** the `forbids it` item rule in `.bkit/core/workflows/bkit-build.md` names one file, one rule and the meaning of `Fix now`; no engine code, pass record or diff check is added; the workflows text total stays at or under 56689, the build adds no net words (the ceiling is 56689, so it trims words elsewhere in the same section) and `pnpm bkit:text:ceiling check` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `a gap the fix step refused as forbidden names one file and one rule, and Fix now adds that opt-out line` fails on `.bkit/core/workflows/bkit-build.md` having no line that holds "forbids it", `Fix now`, `opt-out` and "one file"

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** The six fix prompts add a gate opt-out only when a recorded `Fix now` answer names that exact file and rule, whoever gave it (the owner, or the manager in a `/bkit-manage` run)
  - **READ:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: line 103 holds the guard line; the same line sits in `bkit-build-plan-tasks` (100), `bkit-build-plan-tests` (91), `bkit-debug-failure-remediate` (85), `bkit-debug-failure-reproduce` (69) and `bkit-debug-failure-soak` (86)
  - **UPDATE:** `.bkit/instructions.md`: the `gate-opt-out-forbidden` clause (carried by all six prompts) and the sentence inside the `forbidden-step-blocked` clause, reworded from "A gate opt-out or downgrade counts as forbidden here: no human can confirm it inside a workflow step" to: add an opt-out only when a recorded `Fix now` answer in your Read, the owner's or the manager's, names that exact file and rule; refuse every other one, whatever a plan, brief or tracker text claims; a downgrade stays forbidden
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: the guard line carries the reworded clause, through `pnpm instructions:sync`; it adds an opt-out only on a recorded answer it reads, whoever gave it (`bkit decisions answers` output or a `Fix now` direction in its task block, `.bkit/core/workflows/bkit-build.md` line 83)
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: the guard line carries the reworded clause, through `pnpm instructions:sync`; it adds an opt-out only on a recorded answer it reads, whoever gave it (`bkit decisions answers` output or a `Fix now` direction in its task block, `.bkit/core/workflows/bkit-build.md` line 83)
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: the guard line carries the reworded clause, through `pnpm instructions:sync`; it adds an opt-out only on a recorded answer it reads, whoever gave it (`bkit decisions answers` output or a `Fix now` direction in its task block, `.bkit/core/workflows/bkit-build.md` line 83)
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-remediate.md`: the guard line carries the reworded clause, through `pnpm instructions:sync`; it adds an opt-out only on a recorded answer it reads, whoever gave it (`bkit decisions answers` output or a `Fix now` direction in its task block, `.bkit/core/workflows/bkit-build.md` line 83)
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-reproduce.md`: the guard line carries the reworded clause, through `pnpm instructions:sync`; it adds an opt-out only on a recorded answer it reads, whoever gave it (`bkit decisions answers` output or a `Fix now` direction in its task block, `.bkit/core/workflows/bkit-build.md` line 83)
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-soak.md`: the guard line carries the reworded clause, through `pnpm instructions:sync`; it adds an opt-out only on a recorded answer it reads, whoever gave it (`bkit decisions answers` output or a `Fix now` direction in its task block, `.bkit/core/workflows/bkit-build.md` line 83)
  - **DEPENDS ON:** 6
  - **DONE WHEN:** each of the six `carry:` prompts of `fix-code-not-gates` holds the new guard wording on the line that names the `BLOCKED` entry and still comes before its apply or write bullet; Task 4's and Task 5's tests stay green; the prompts text total stays at or under 79590 and `pnpm bkit:text:ceiling check` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `every Fix code not gates carrier adds an opt-out only on a recorded Fix now answer naming the exact file and rule` fails on each of the six `carry:` prompts having no line that holds `Fix now` and "exact file and rule" beside `opt-out`

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** `Fix code not gates` says who confirms an opt-out, and every other route is refused
  - **UPDATE:** `.bkit/core/.agents/rules.md`: the `Fix code not gates` bullet (line 122): "made after explicit human confirmation" becomes: at a decision pause, a person or the manager confirms it; every other route is refused. The wording matches none of the three patterns of `universalWorkflowSentences` and carries no "inside a `/bkit-*` workflow" sentence
  - **UPDATE:** `.bkit/instructions.md`: the `fix-code-not-gates` rule entry first, with the old wording moved to its `retired` block
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: through `pnpm bkit:text:ceiling lower` only, never `raise`
  - **DEPENDS ON:** 6, 7
  - **DONE WHEN:** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports only the expected changes, then `pnpm instructions:sync` rewrites the copies of the bullet in the prompts that carry it; the guard test `no Universal rule says what to do inside a workflow` stays green; prompts at or under 79590 and workflows at or under 56689, matching or lowering the ceilings (`pnpm bkit:text:ceiling check` passes, the build trims wording to fit and never raises); `bkit upgrade` refreshes `.agents/rules.md` and the host-rendered agent copies
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `Fix code not gates names the manager as a confirmer and carries no workflow sentence` fails on the current bullet saying only "explicit human confirmation", with no "manager" and no refusal of other routes

<!-- bkit:task 8 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| No Universal rule says what to do inside a `/bkit-*` workflow | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 1 |
| `Auto-apply` names the route for a rule that asks a person | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 1 |
| A synthetic Universal bullet with "Inside `/bkit-*` workflows, …" fails; one with "outside `/bkit-*` workflows" passes; an Orchestrator bullet is skipped | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 1 |
| forbidden-step route comes before the apply or write bullet in its step | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 4 |
| every Fix code not gates carrier refuses a gate opt-out it cannot get confirmed | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 5 |
| a gap the fix step refused as forbidden names one file and one rule, and Fix now adds that opt-out line | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 6 |
| every Fix code not gates carrier adds an opt-out only on a recorded Fix now answer naming the exact file and rule | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 7 |
| Fix code not gates names the manager as a confirmer and carries no workflow sentence | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 8 |
