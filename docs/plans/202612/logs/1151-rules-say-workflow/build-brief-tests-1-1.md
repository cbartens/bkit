# Brief: group 1 — One workflow route for rules that ask a person (tests)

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

- Group 1: One workflow route for rules that ask a person — this group
  - TASK 1: Add the guard test and its helper — open
  - TASK 2: Give five prompts a `BLOCKED` route for a refused gate opt-out or downgrade — done
  - TASK 3: Move the workflow sentences into `Auto-apply` and sync the copies — done

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add the guard test and its helper
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: a `describe` that reads the managed block of `.bkit/core/.agents/rules.md`, fails on each § Universal Rules bullet that `universalWorkflowSentences` returns, and fails when § Orchestrator Rules `Auto-apply` lacks "follow the route the step names"; plus the synthetic cases
  - **UPDATE:** `.bkit/core/engine/tools/instructions-sources.ts`: add the export `universalWorkflowSentences(rulesMd: string): string[]` beside `ruleBullets`; it returns the managed-block bullets above `### Orchestrator Rules` that contain "inside `/bkit-*` workflow", "inside a `/bkit-*` workflow" (any case) or "Exception: `/bkit-*` workflow"
  - **UPDATE:** `docs/testing.md`: the `instructions.test.ts` row (line 1011) names the workflow-sentence guard
  - **READ:** `.bkit/core/.agents/rules.md`: the managed block the helper scans
  - **DONE WHEN:** the guard test fails on exactly the six rules with a sentence in the audit table and on the current `Auto-apply`, the synthetic cases pass, `pnpm build` has refreshed `dist/tools/instructions-sources.js`, and the `docs/testing.md` row names the guard
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `no Universal rule says what to do inside a workflow` fails on `Recommend, do not decide`, `Major changes`, `Check gates first`, `Pushes`, `No downgrades` and `Fix code not gates` each carrying a workflow sentence
    - `.bkit/core/engine/tools/instructions.test.ts` `Auto-apply names the route for a rule that asks a person` fails on the current `Auto-apply` lacking the route text
    - `.bkit/core/engine/tools/instructions.test.ts` `flags a Universal bullet that says inside a workflow, passes outside, skips Orchestrator bullets` fails on the helper `universalWorkflowSentences` not returning the "Inside" bullet

<!-- bkit:task 1 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| No Universal rule says what to do inside a `/bkit-*` workflow | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 1 |
| `Auto-apply` names the route for a rule that asks a person | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 1 |
| A synthetic Universal bullet with "Inside `/bkit-*` workflows, …" fails; one with "outside `/bkit-*` workflows" passes; an Orchestrator bullet is skipped | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 1 |
