# Brief: group 1 — One workflow route for rules that ask a person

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
  - TASK 2: Give five prompts a `BLOCKED` route for a refused gate opt-out or downgrade — open
  - TASK 3: Move the workflow sentences into `Auto-apply` and sync the copies — open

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

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Give five prompts a `BLOCKED` route for a refused gate opt-out or downgrade
  - **READ:** `.bkit/core/prompts/bkit-debug-failure-remediate.md`: line 85 holds the route sentence to reuse
  - **READ:** `.bkit/core/prompts/bkit-design-generate.md`: open questions with `Recommended` already named (line 150)
  - **READ:** `.bkit/core/prompts/bkit-design-update.md`: the same route (line 81)
  - **READ:** `.bkit/core/prompts/bkit-plan-generate.md`: the same route (line 48)
  - **READ:** `.bkit/core/prompts/bkit-plan-update.md`: the same route (line 40)
  - **READ:** `.bkit/core/prompts/bkit-design-spike.md`: the `BLOCKED` claim route (line 72)
  - **READ:** `.bkit/core/prompts/bkit-audit-generate.md`: the `Not Checked` route (line 70)
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: an **If** step appending `BLOCKED — {step}: {rule} forbids it` for a step needing what `No downgrades` or `Fix code not gates` forbids
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: the same entry
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: the same entry
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-reproduce.md`: the same entry (its `BLOCKED` log appears only at line 78 and the log format)
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-soak.md`: the same entry (its `BLOCKED` appears only at line 103 and the log format)
  - **UPDATE:** `.bkit/instructions.md`: a § Clauses entry for the sentence, since it lands in 2+ prompts, carrying the sentence from `bkit-debug-failure-remediate.md:85`
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: only a row of the five prompts that no longer describes it
  - **DONE WHEN:** each of the 12 prompts in the audit table names its route, cited by file and line in the build log, and `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports no clause drift for the new sentence
  - **TEST FIRST:** n/a — a wording change in prompts; the instructions check and `instructions-coverage.test.ts` cover the added clause

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Move the workflow sentences into `Auto-apply` and sync the copies
  - **UPDATE:** `.bkit/core/.agents/rules.md`: delete the six sentences quoted in the audit table; replace `Auto-apply` with the text in the Decisions of #1151: "Do not request human confirmation between procedure steps, except at a workflow's named decision points. **If** a rule asks a person or says **STOP** → follow the route the step names. **If** the step names none → for a choice, pick the option you recommend and say so in the step's output; for an action, do not take it, record it as a block in the step's output and continue."
  - **UPDATE:** `.bkit/instructions.md`: the seven matching rule entries first, with each old wording moved to its `retired` block
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: through `pnpm bkit:text:ceiling lower`
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports only the expected changes, then `pnpm instructions:sync` rewrites the copies in the 18 prompts that carry a changed rule; Task 1's tests and the rest of `.bkit/core/engine/tools/instructions.test.ts` pass; `pnpm bkit:text:ceiling check` passes; `bkit upgrade` refreshes `.agents/rules.md` and the host-rendered agent copies
  - **TEST FIRST:** n/a — rule wording; Task 1's tests go green

<!-- bkit:task 3 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| One workflow route for rules that ask a person | `.bkit/core/.agents/rules.md` | `grep -n "Auto-apply\|inside .*bkit-\*" .bkit/core/.agents/rules.md`; `grep -n "Auto-apply" .bkit/instructions.md`; `docs/capabilities.md` | `.bkit/core/.agents/rules.md` `Auto-apply` — says no confirmation between steps, missing the route for a rule that asks | EXTEND | Replace its text with the route text of #1151 and delete the six per-rule sentences |
| Find workflow sentences in the Universal rules | `.bkit/core/engine/tools/instructions-sources.ts` | `grep -n "^export" .bkit/core/engine/tools/instructions-sources.ts`; references to `ruleBullets` and `sectionOf`; `docs/capabilities.md` for `instructions-sources` | `ruleBullets` — returns the managed block's top-level bullets, with no Universal / Orchestrator split | EXTEND | Add one export beside `ruleBullets` that splits at `### Orchestrator Rules` and matches the workflow wording, so the synthetic test can red first |
| Guard test for the rules | `.bkit/core/engine/tools/instructions.test.ts` | `grep -n "describe(" .bkit/core/engine/tools/instructions.test.ts`; the `rule groups the Rules clauses name exist` block (line 243) | the `rule groups` block — reads the managed block of `.agents/rules.md`, checks headings only | EXTEND | A new `describe` in the same file reuses its managed-block read |
| Route for a refused gate opt-out or downgrade in five prompts | `.bkit/core/prompts/bkit-build-plan-tasks.md` | `grep -n "BLOCKED\|opt-out\|downgrad\|forbids" .bkit/core/prompts/*.md`; `grep -n "forbids it" .bkit/instructions.md` | `.bkit/core/prompts/bkit-debug-failure-remediate.md:85` — already holds the route sentence | EXTEND | Reuse that sentence in the other five prompts, as a clause in `.bkit/instructions.md` § Clauses once two prompts carry it |

### Architecture entries

#### [MODIFY] `.bkit/core/.agents/rules.md`

- **Existence Check:** the file exists, with `Auto-apply` at line 162 and the six sentences at lines 32, 35, 78, 104, 121 and 122.
- Delete the six sentences; replace `Auto-apply` with the Decisions text of #1151.

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** the file exists, with entries for the seven rules.
- The seven matching rule entries first, old wording in each `retired` block; a clause for the Task 2 sentence.

Reuse Inventory rows left out: 0; Architecture entries left out: 3 — read them in docs/plans/202612/1151-rules-say-workflow-plan.md § Reuse Inventory and § Architecture & Component Changes.
