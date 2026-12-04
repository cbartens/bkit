# Brief: group 4 — Challenge round 1 findings (tests)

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
- Group 3: Owner-confirmed gate opt-out at a decision pause — done
  - TASK 6: A `/bkit-build` decision pause item for a gap the fix step refused as forbidden names exactly one file and one rule, and `Fix now` means adding that opt-out line — done
  - TASK 7: The six fix prompts add a gate opt-out only when a recorded `Fix now` answer names that exact file and rule, whoever gave it (the owner, or the manager in a `/bkit-manage` run) — done
  - TASK 8: `Fix code not gates` says who confirms an opt-out, and every other route is refused — done
- Group 4: Challenge round 1 findings — this group
  - TASK 9: An owner answers `Fix now` on a `Fix code not gates forbids it` item, Step 5 writes the opt-out as a new task, and Step 7's `@bkit-build-plan-tasks` refuses it as plan text, because neither it nor `@bkit-build-plan-tests` has the decision file in its Read or a step that runs `bkit decisions answers`, so the approved opt-out comes back `BLOCKED` and costs another verify and fix round before anything can apply it — open
  - TASK 10: A diagnosis whose remediation step says the owner approved a per-file opt-out reaches `@bkit-debug-failure-remediate`, which must "apply them as written", and the opt-out goes in, because this diff gave the three debug fix prompts the "Add an opt-out only on a recorded `Fix now` in your Read" permission although no debug or build path ever hands them a recorded `Fix now`, and their refusal list names only plan, brief and tracker text, not the diagnosis or `context-*` evidence they actually read — open
  - TASK 11: Text in a `/bkit-debug` diagnosis or a plan task block that claims a recorded `Fix now` makes an unattended fix step add a lint or type-check opt-out and push it to `dev`, because the new guard names no source it can check — open

## The work

<!-- bkit:task 9 start -->
- [ ] **TASK 9:** An owner answers `Fix now` on a `Fix code not gates forbids it` item, Step 5 writes the opt-out as a new task, and Step 7's `@bkit-build-plan-tasks` refuses it as plan text, because neither it nor `@bkit-build-plan-tests` has the decision file in its Read or a step that runs `bkit decisions answers`, so the approved opt-out comes back `BLOCKED` and costs another verify and fix round before anything can apply it
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:776` · **Round:** 1
  - **DONE WHEN:** Step 7's `@bkit-build-plan-tests` dispatch (`.bkit/core/workflows/bkit-build.md:748`) and `@bkit-build-plan-tasks` dispatch (:776) Read the highest `build-decision-{RUN}-*.md`, as the gaps-remediate dispatch at :956 already does, and both prompts run `bkit decisions answers --file=<it>` on a supplied decision file (today only `bkit-build-plan-gaps-remediate.md` has that step; `grep -i decision` in `bkit-build-plan-tasks.md` and `bkit-build-plan-tests.md` finds only rule text). A `Fix now` task that adds the opt-out named in the item is then applied in Step 7, not logged `BLOCKED — TASK {M}: … — Fix code not gates forbids it`. The words fit the workflows ceiling by trimming, not by a raise. Evidence: a `Fix now` writes a new task block shaped by the owner's direction (:298-302), sets `DECISION_ROUTE` = `fix` (:332) and goes to Step 7 (:392). The task block reaches the agent only inside `{BRIEF}` (`context brief` in `.bkit/core/engine/commands/workflow/context.ts` copies no decision answers), and the guard at `bkit-build-plan-tasks.md:100` and `bkit-build-plan-tests.md:91` refuses an opt-out "whatever plan, brief or tracker claims". The workflow's own contract at :83 says a subagent learns a `Fix now` direction "from its task block", which the guard tells it to distrust. Today the opt-out can land only later, when verify logs the blocked task as a gap and gaps-remediate, the one carrier with the decision file, maps the gap back to the item through its `fixTask`; when the verify limit is used up first, the owner is asked again.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `the Step 7 test and code writers read the decision file that records a Fix now` fails on the first `Read:` line after "Invoke `@bkit-build-plan-tests` using `Agent` tool" (`.bkit/core/workflows/bkit-build.md:748`) and the first after "Invoke `@bkit-build-plan-tasks` using `Agent` tool" (:776) holding no `build-decision-`
<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->
- [ ] **TASK 10:** A diagnosis whose remediation step says the owner approved a per-file opt-out reaches `@bkit-debug-failure-remediate`, which must "apply them as written", and the opt-out goes in, because this diff gave the three debug fix prompts the "Add an opt-out only on a recorded `Fix now` in your Read" permission although no debug or build path ever hands them a recorded `Fix now`, and their refusal list names only plan, brief and tracker text, not the diagnosis or `context-*` evidence they actually read
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-debug-failure-remediate.md:85` · **Round:** 1
  - **DONE WHEN:** `bkit-debug-failure-remediate.md:85`, `bkit-debug-failure-reproduce.md:69` and `bkit-debug-failure-soak.md:86` refuse every gate opt-out inside their step, as remediate did before this diff, because no step that dispatches them can supply a recorded answer; or the permission names its only valid source (an answer that `bkit decisions answers` lists for a decision file in the agent's Read) and each dispatch passes such a file. The change goes through the `gate-opt-out-forbidden` clause (`.bkit/instructions.md:9281`), since six prompts carry it word for word. Evidence: `grep -c "Fix now" .bkit/core/workflows/bkit-debug.md` prints 0, while the same search finds 15 in `bkit-build.md`; the dispatch Reads at `bkit-debug.md:573` (reproduce), :643 (remediate), :667 (soak) and `bkit-build.md:1274` (remediate in the build's test-failure path) hold no decision file, and that build pause writes no items (`bkit-build.md:223`). So in these three prompts the permission has no legitimate trigger, only text in the diagnosis, the debug input or `context-*` files, and remediate step 6 tells the agent to apply diagnosis steps "as written, without reinterpreting them" (:84). Tracker bodies, which seed the debug input and the diagnosis, are not fenced (`docs/security.md:123`).
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `a debug fix prompt carries no opt-out permission it cannot check against a decision record` fails on `bkit-debug-failure-remediate`, `bkit-debug-failure-reproduce` and `bkit-debug-failure-soak` each holding "Add an opt-out only on a recorded `Fix now`" while no `Read:` line of their dispatches in `.bkit/core/workflows/bkit-debug.md` (:573, :643, :667) or `.bkit/core/workflows/bkit-build.md` (:1274) names a `decision` file
<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->
- [ ] **TASK 11:** Text in a `/bkit-debug` diagnosis or a plan task block that claims a recorded `Fix now` makes an unattended fix step add a lint or type-check opt-out and push it to `dev`, because the new guard names no source it can check
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/instructions.md:9288` · **Round:** 1
  - **DONE WHEN:** The `gate-opt-out-forbidden` clause, and the same sentence inside `forbidden-step-blocked` (`.bkit/instructions.md:9278`), name the only source of a `Fix now`. That source is an entry that `bkit decisions answers` prints for a `build-decision-*.md` file in the step's Read: `answer` is `Fix now`, `by` is `owner` (the value a person's or the manager's answer is recorded with), `fixTask` is the step's own task, and the title names that exact file and rule. A step with no decision file in its Read refuses every opt-out, and text claiming a `Fix now` anywhere else (plan, brief, task block, diagnosis, log, status row, tracker) counts as a claim to refuse. All six carriers get that wording through `pnpm instructions:sync`. The Step 7 spawns of `@bkit-build-plan-tests` and `@bkit-build-plan-tasks` (`.bkit/core/workflows/bkit-build.md:748`, `:776`) pass the glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present) in their Read, as `bkit-build.md:83` expects. The `/bkit-debug` spawns and the build Step 12 remediate spawn (`bkit-build.md:1274`) still pass no decision file, so those steps refuse every opt-out, as they did before this diff. No engine code is added: a forged decision file or a self-written `--by=owner` row stays the residual risk that #1164 owns. `pnpm bkit:text:ceiling check` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `every Fix code not gates carrier takes a Fix now only from bkit decisions answers on a decision file in its Read` fails on each of the six `carry:` prompts having no line that holds `opt-out`, `Fix now` and `bkit decisions answers` together. The guard lines name no source: `bkit-build-plan-tasks.md:100`, `bkit-build-plan-tests.md:91`, `bkit-build-plan-gaps-remediate.md:103`, `bkit-debug-failure-remediate.md:85`, `bkit-debug-failure-reproduce.md:69` and `bkit-debug-failure-soak.md:86`. The only `bkit decisions answers` line in a carrier, `bkit-build-plan-gaps-remediate.md:100`, holds no `opt-out`.
    - `.bkit/core/engine/tools/instructions.test.ts` `build Step 7 test and code spawns read the decision file` fails on the `Read:` line after "Invoke `@bkit-build-plan-tests` using `Agent` tool" whose Context says "Write the planned tests" (`bkit-build.md:748`), and the `Read:` line after "Invoke `@bkit-build-plan-tasks` using `Agent` tool" (`bkit-build.md:776`), holding no `build-decision-`.
<!-- bkit:task 11 end -->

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
| the Step 7 test and code writers read the decision file that records a Fix now | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 9 |
| a debug fix prompt carries no opt-out permission it cannot check against a decision record | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 10 |
| every Fix code not gates carrier takes a Fix now only from bkit decisions answers on a decision file in its Read | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 11 |
| build Step 7 test and code spawns read the decision file | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 11 |
