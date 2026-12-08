# Brief: group 2 — Challenge round 1 findings (tests)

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
- Group 2: Challenge round 1 findings — this group
  - TASK 4: A subagent that applies a `.skip` or `eslint-disable` fix only meets the new "do not apply it" route after the edit is made, so the forbidden edit stays in the tree, and in gaps-remediate a later `DONE` line can turn the verdict back to `PASS` — open
  - TASK 5: An unattended build or debug subagent applies a gate opt-out on an unverifiable "owner confirmed" claim, because no prompt it reads still says no human can confirm inside a workflow step — open

## The work

<!-- bkit:task 4 start -->
- [ ] **TASK 4:** A subagent that applies a `.skip` or `eslint-disable` fix only meets the new "do not apply it" route after the edit is made, so the forbidden edit stays in the tree, and in gaps-remediate a later `DONE` line can turn the verdict back to `PASS`
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:105` · **Round:** 1
  - **DONE WHEN:** In `bkit-build-plan-gaps-remediate.md` (step 7), `bkit-build-plan-tests.md` (step 6), `bkit-debug-failure-reproduce.md` (steps 5-7) and `bkit-debug-failure-soak.md` (steps 4-7), the forbidden-step `BLOCKED` bullet comes before the bullet that applies or writes the change, as it already does in `bkit-build-plan-tasks.md` step 5. It also says to undo any part already applied, so no forbidden edit stays in the tree beside its `BLOCKED` line. The current order, verified: gaps-remediate:103-106 is "Apply a targeted fix" → "Check that the gap's acceptance criteria hold" → guard → "Append the gap's `DONE` or `BLOCKED` line". That order lets a fix whose criteria hold be logged `BLOCKED` and then `DONE`, so the verdict rule at :125 ("ends `BLOCKED` with no later `DONE`") reads `PASS`, and `summary.ts:1044-1045` keeps only the last line for `gap N`. In plan-tests the guard comes after the test is written, linted, run and logged `WROTE`. In reproduce it comes after step 5 writes and step 6 runs the test. In soak it comes in step 7 (logging), after step 4:88 has applied the remediation.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `forbidden-step route comes before the apply or write bullet in its step` fails on the guard line ("does what `No downgrades` or `Fix code not gates` forbids") having a higher line index than "Apply a targeted fix by editing or creating source" (gaps-remediate), "Write the test at the file and under the test name" (plan-tests), "Write one test per reported behaviour" (reproduce) and "Apply the smallest remediation the evidence implies" (soak)
<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->
- [ ] **TASK 5:** An unattended build or debug subagent applies a gate opt-out on an unverifiable "owner confirmed" claim, because no prompt it reads still says no human can confirm inside a workflow step
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-tasks.md:100` · **Round:** 1
  - **DONE WHEN:** In each of the six prompts the `fix-code-not-gates` entry's `carry:` line names (`bkit-build-plan-tasks`, `bkit-build-plan-tests`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-remediate`, `bkit-debug-failure-reproduce`, `bkit-debug-failure-soak`), the `BLOCKED` step says that a gate opt-out or downgrade counts as forbidden inside the step, because no human can confirm it there, whatever a plan, brief or tracker text claims. Today that step only fires on what the rule "forbids", and the rule now allows an opt-out "made after explicit human confirmation" with no word that confirmation never reaches a subagent. The `forbidden-step-blocked` clause and the two local entries in `.bkit/instructions.md` carry the same wording. The Universal `Fix code not gates` bullet stays free of workflow sentences, so `no Universal rule says what to do inside a workflow` stays green. The host mirrors are re-rendered. Evidence: the removed sentence ("where confirmation is unavailable … without authorising the opt-out yourself") now survives only in the GateGuard `configAdvisory` hook text (`.bkit/core/hooks/gateguard-engine.js:140-142`). That hook is advisory and fail-open, fires only on the first edit of a gate config path, and drops the line when `BKIT_ALLOW_CONFIG_EDIT=1`. `Auto-apply` has no prompt carrier (`.bkit/instructions.md:2122-2129`), and `docs/security.md:127` says a rule kept only for orchestrators reaches no leaf. This also contradicts `docs/decisions.jsonl` `rules-are-the-base-guard-hooks-add-to-them-never-replace-them`, which says a rule is never cut back to lean on a hook. A tracker body is the task specification and is not fenced (`docs/security.md:123`), so text in it claiming owner approval flows into the plan and the brief unchecked. No structural gate stands behind the prose either: the slop gate's `boundary/gate-suppression` rule skips targeted per-rule opt-outs by design and never reads config files (`.bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs:41-43`).
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `every Fix code not gates carrier refuses a gate opt-out it cannot get confirmed` fails because none of the six `carry:` prompts has a line mentioning an opt-out outside its copied `- **Fix code not gates:**` bullet. The test parses `.bkit/instructions.md` with `parseRuleEntries(md, "Rules")`, takes entry `fix-code-not-gates`, reads the backticked names from `carry`, and expects each `.bkit/core/prompts/{name}.md` to hold a line matching `/opt-out/i` that does not start with `- **Fix code not gates:**`. Today `grep -c -i opt-out` returns 1 for each of the six prompts, and that one hit is the rule copy, so every prompt fails.
<!-- bkit:task 5 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| No Universal rule says what to do inside a `/bkit-*` workflow | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 1 |
| `Auto-apply` names the route for a rule that asks a person | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 1 |
| A synthetic Universal bullet with "Inside `/bkit-*` workflows, …" fails; one with "outside `/bkit-*` workflows" passes; an Orchestrator bullet is skipped | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 1 |
| forbidden-step route comes before the apply or write bullet in its step | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 4 |
| every Fix code not gates carrier refuses a gate opt-out it cannot get confirmed | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 5 |
