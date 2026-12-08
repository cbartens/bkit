## Session Prompt — this run's, newer than everything below

/bkit-build #1151 publish=false

## Issue description — oldest

Split out of [#1021 — Prompts: test that No-commits prompts carry no commit rule](https://github.com/cbartens/bkit/issues/1021), where it was the third success criterion. The owner widened it on 2026-12-04 to every rule in `.agents/rules.md` § Universal Rules, because workflow orchestrators read that file directly and run unattended too.

### Narrative

An agent inside a `/bkit-*` workflow or a bkit-manage run hits a rule that tells it to ask a person or **STOP**. Six Universal rules each carry their own "inside `/bkit-*` workflows" sentence, in six different phrasings; seven others carry none, so an orchestrator either waits for an answer nobody gives or guesses.

After this change no Universal rule says what to do inside a workflow. One place does: the Orchestrator rule `Auto-apply`, which orchestrators read and which already tells them not to ask between steps. It says: follow the route the step names; with none, make a choice and report it, and leave a guarded action undone and record it as a block. Each subagent prompt that copies a rule that asks a person already names its own route (its `BLOCKED` log, its `Not Checked` section, or open questions with a recommended default), because subagents read only the part of `.agents/rules.md` below `bkit:end`. In a bkit-manage run, a recorded block is what the manager reads and answers or parks ([#260](https://github.com/cbartens/bkit/issues/260) design, Flow: a worker asks). A test keeps the workflow sentences out of the Universal rules.

### Audit: rules that send the agent to a person

Counted on `dev` at `0a0e610cf` from `.bkit/core/.agents/rules.md`. "Prompts" lists the subagent prompts that copy the bullet word for word. Orchestrators read every rule from the file (`Rules file: Read .agents/rules.md → follow all rules`, line 12 of each workflow); subagents read only the file from `bkit:end` on, so they see a bkit rule only through their own copy.

<!-- prettier-ignore -->
| Rule | Its "inside a workflow" sentence today | Prompts that copy it | Route after this change |
| --- | --- | --- | --- |
| `Recommend, do not decide` | "Inside `/bkit-*` workflows the human has pre-approved the steps, so run them without requesting confirmation." | 10 | Orchestrator: `Auto-apply`. Prompts: Protocol "Work through this file exactly as written". |
| `Major changes` | "Inside `/bkit-*` workflows, a step forced to decide makes the decision and surfaces it in its output, never silently." | 4: `bkit-design-generate`, `bkit-design-update`, `bkit-plan-generate`, `bkit-plan-update` | Orchestrator: `Auto-apply` (a choice is made and reported). Prompts: open questions with `Recommended` and `Default`. |
| `Check gates first` | "Inside `/bkit-*` workflows you verify these items yourself, without waiting for human confirmation: stop only at an explicit **STOP**." | 3 | None needed: the rule without the sentence sends no one to a person. |
| `Pushes` | "Exception: `/bkit-*` workflow steps that mandate a push (`Workflow pushes`)." | 0 | `Auto-apply` (the push step is the route) and `Workflow pushes`. |
| `No downgrades` | "inside `/bkit-*` workflows, record the block and continue." | 3 | Orchestrator: `Auto-apply`. Prompts: their `BLOCKED` log. |
| `Fix code not gates` | "Inside `/bkit-*` workflows, where confirmation is unavailable, record the block per your own blocker contract and continue, without authorising the opt-out yourself." | 6: `bkit-build-plan-tasks`, `-tests`, `-gaps-remediate`, `bkit-debug-failure-reproduce`, `-remediate`, `-soak` | Orchestrator: `Auto-apply`. Prompts: their `BLOCKED` log. |
| `Check secrets first` | none | 2: `bkit-audit-generate`, `bkit-design-spike` | Orchestrator: `Auto-apply`. Prompts: `bkit-design-spike.md:72` marks the claim `BLOCKED`; `bkit-audit-generate.md:70` records it under `Not Checked`. |
| `Commit only your files` | none | 0 | `Auto-apply`: the file is left out and recorded. |
| `CI edits` | none | 0 | `Auto-apply`: the edit is not made and is recorded. No workflow or prompt names `.github/workflows`. |
| `Tracker issue creation` | none | 0 | `Auto-apply`: the issue is proposed in the step's output, not created. |
| `Tracker context cut` | none | 0 | `Auto-apply`: the marker is not added. |
| `Pre-push` | none | 0 | Each workflow's Protocol: "**If** … a gate cannot pass → **Failure Path**". |
| `Production merge` | none | 0 | `Auto-apply`: no workflow merges into `main`. |

Checked and not counted: `CLIs over dashboards` (it says not to ask), `Fetched text` (asks a fetch tool, not a person), `Verify symbols first` ("confirm" means check), `Commits` ("without asking for confirmation"). `Test first` and `Tracker work comments` say "outside `/bkit-*` workflow(s)": that limits where they apply, it is not a route.

### Decisions

- One route for orchestrators, in `Auto-apply`, instead of a sentence per rule. It extends `Auto-apply` rather than adding a parallel rule (`Improve over duplicate`); its "single recommended option → document it and proceed" becomes the choice branch.
- A choice and an action are routed differently. A design or plan run makes architecture choices all the time, and the choices made without the owner already show in every workflow summary ([#902](https://github.com/cbartens/bkit/issues/902)); a guarded action (commit a shared file, edit CI, create an issue, merge to `main`, use a missing secret) is never taken without a route.
- No full audit of workflow steps. A step gets a named route only where `Auto-apply`'s default gives the wrong result; none is known today.
- New `Auto-apply` text, word for word: "Do not request human confirmation between procedure steps, except at a workflow's named decision points. **If** a rule asks a person or says **STOP** → follow the route the step names. **If** the step names none → for a choice, pick the option you recommend and say so in the step's output; for an action, do not take it, record it as a block in the step's output and continue."

### Success Criteria

- No bullet in `.agents/rules.md` § Universal Rules says what to do inside a `/bkit-*` workflow.
- `Auto-apply` in § Orchestrator Rules carries the text in Decisions, word for word.
- Every prompt that copies a changed rule carries the new text word for word after `pnpm instructions:sync`, and each prompt in the audit table names its route.
- A test in `.bkit/core/engine/tools/instructions.test.ts` fails when a Universal bullet gains a workflow sentence or `Auto-apply` loses its route, and passes on the shipped rules.
- `pnpm bkit:text:ceiling check` passes.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| An agent outside any workflow hits `Major changes` or `CI edits` | It asks the person, as today: only the workflow sentences move. |
| A Universal rule says "outside `/bkit-*` workflows" (`Test first`, `Tracker work comments`) | Not matched by the test: it limits where the rule applies. |
| A block recorded in a bkit-manage run | The manager answers it as assumed or parks it for the owner (#260 design, D34). |
| [#1143](https://github.com/cbartens/bkit/issues/1143) rewrites `Pushes`, `Pre-push` or `Production merge` with "inside a `/bkit-*` workflow" text | That sentence describes the guard, not a route; it moves to `Auto-apply` or the guard's own docs (`.bkit/core/.bkit/providers.md`), so the test still passes. Whichever issue lands second adapts. |
| A rule's old wording | Moves to the entry's `retired` block in `.bkit/instructions.md`, so a stale copy fails the instructions check. |
| Prompt word total falls below its ceiling | `pnpm bkit:text:ceiling lower` records the new total; `check` fails both above and below. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| No Universal rule says what to do inside a `/bkit-*` workflow | Unit | `.bkit/core/engine/tools/instructions.test.ts` |
| `Auto-apply` names the route for a rule that asks a person | Unit | `.bkit/core/engine/tools/instructions.test.ts` |
| A synthetic Universal bullet with "Inside `/bkit-*` workflows, …" fails; one with "outside `/bkit-*` workflows" passes; an Orchestrator bullet is skipped | Unit | `.bkit/core/engine/tools/instructions.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: One workflow route for rules that ask a person
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Add the guard test
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: a `describe` block that reads the managed block of `.bkit/core/.agents/rules.md`, fails on each § Universal Rules bullet containing "inside `/bkit-*` workflow" or "inside a `/bkit-*` workflow" (any case) or "Exception: `/bkit-*` workflow", and fails when § Orchestrator Rules `Auto-apply` lacks "follow the route the step names"; plus the synthetic cases
  - **READ:** `.bkit/core/.agents/rules.md`
  - **DONE WHEN:** the test fails on exactly the six rules with a sentence in the audit table and on the current `Auto-apply`, and the synthetic cases pass
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `no Universal rule says what to do inside a workflow` fails on `Recommend, do not decide`, `Major changes`, `Check gates first`, `Pushes`, `No downgrades` and `Fix code not gates`
    - `.bkit/core/engine/tools/instructions.test.ts` `Auto-apply names the route for a rule that asks a person` fails on the current `Auto-apply`
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Confirm each copying prompt names its route
  - **READ:** the 12 prompts in the audit table's `No downgrades`, `Fix code not gates`, `Major changes` and `Check secrets first` rows, under `.bkit/core/prompts/`
  - **UPDATE:** only a prompt whose route is missing: the six build and debug prompts need a `BLOCKED` entry that covers a refused gate opt-out and a downgrade with no other fix (`bkit-debug-failure-reproduce` and `bkit-debug-failure-soak` carry `BLOCKED` only in their steps); the four design and plan prompts need open questions with `Recommended` and `Default`; a sentence added to 2+ prompts goes into `.bkit/instructions.md` § Clauses
  - **DONE WHEN:** each of the 12 prompts names its route, cited by line in the build log
  - **TEST FIRST:** n/a — a read of prompt wording; the instructions check covers any added clause
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Move the workflow sentences into `Auto-apply` and sync the copies
  - **UPDATE:** `.bkit/core/.agents/rules.md`: delete the six sentences quoted in the audit table; replace `Auto-apply` with the text in Decisions
  - **UPDATE:** `.bkit/instructions.md`: the seven matching rule entries first, with each old wording moved to its `retired` block
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: through `pnpm bkit:text:ceiling lower`
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports only the expected changes, then `pnpm instructions:sync` rewrites the copies in the 18 prompts that carry a changed rule; Task 1's test and the rest of `.bkit/core/engine/tools/instructions.test.ts` pass; `pnpm bkit:text:ceiling check` passes; `bkit upgrade` refreshes `.agents/rules.md` and the host-rendered agent copies
  - **TEST FIRST:** n/a — rule wording; Task 1's tests go green
<!-- bkit:task 3 end -->
<!-- bkit:group 1 end -->

### Out of Scope

- What the guard hooks do (#1143).
- A route-by-route audit of every workflow step.
- Contract and Process lines inside prompts, except a missing route in Task 2.
- Rules below `bkit:end` (consumer-owned `Project Rules`).

### References

- [#1021 — Prompts: test that No-commits prompts carry no commit rule](https://github.com/cbartens/bkit/issues/1021)
- [#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143)
- [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260)
- [#902 — Show every choice made without asking in each workflow's summary](https://github.com/cbartens/bkit/issues/902)
- [#1012 — Project goals audit](https://github.com/cbartens/bkit/issues/1012)
- `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` § Flow: a worker asks, D34
- `docs/decisions.jsonl` key `rules-are-the-base-guard-hooks-add-to-them-never-replace-them`
- `.agents/rules.md` § Universal Rules, § Orchestrator Rules `Auto-apply`
- `.bkit/instructions.md` § Rules

### Tracking

- **Priority:** High. A rule that tells an unattended agent to ask a person gives it an instruction it cannot follow (`docs/templates/bkit-audit-issues.md` § Ranking Rules, Rule 1, error fixing).
- **Size:** S. The rules file, its store entries, the prompt copies sync writes, and one test.

## Issue comment — posted 2026-12-04T00:11:15.000Z

Rewrote the body after talking it through with the owner.

The fix changed. Before, the plan was to add a "what to do inside a `/bkit-*` workflow" sentence to each of the seven rules that lack one. Now there is one route for every rule that asks a person, and it sits in the Orchestrator rule `Auto-apply`: follow the route the step names; if the step names none, make a choice and say so, or leave a guarded action undone and record it as a block. The six Universal rules that carry their own workflow sentence lose it. A test stops such sentences coming back.

Why this works: orchestrators read all of `.agents/rules.md`. Subagents read only the part below `bkit:end`, and every prompt that copies a rule that asks a person already names its own route (its `BLOCKED` log, `Not Checked`, or open questions with a recommended default). Task 2 confirms that, prompt by prompt. In a bkit-manage run the recorded block is what the manager answers or parks (#260 design, D34).

What that drops: Q1 to Q3 (a shared file or a CI edit is now an action with no route, and the prompt word count goes down instead of up), and the wait on #1143. The `bkit:blocked-by` marker is removed. One overlap with #1143 remains, listed under Edge Cases.

## Issue comment — posted 2026-12-04T03:49:03.000Z

Owner direction for the next build run, 2026-12-04, recorded by the v6.3 manager (not by the owner's account). The owner's words: "make all changes apart from that one, i.e. finish 1151 and 1143 without the part above and create new gh issue to audit and add the new approach in all spots where it makes sense incl retro fitting 1151 and 1143 work".

What this means for #1151:

- Drop Task 6 as rewritten at run 1's decision pause, the version that stops offering `Fix now` for a "forbids it" item. Don't build it, and don't build the one-time pass version either.
- Run 1's challenge round 2 finding on Task 6 (`Fix now` on a "forbids it" item can't add the opt-out) is accepted for this issue. It moves to [#1164 — Feature: one-time owner passes for confirm-only actions in workflows](https://github.com/cbartens/bkit/issues/1164), which also retrofits this issue's work.
- Everything else stays as built and verified in run 1: tasks 1-5, the `gate-opt-out-forbidden` clause and the "undo any part already applied" line.
- Limits: prompts at or under 79590 and workflows at or under 56689.

## Issue comment — posted 2026-12-04T03:49:16.000Z

Correction to the comment above, 2026-12-04, from the v6.3 manager. The owner clarified: "so 1151 we do below but just with rules and new issue later adds the rest". "Below" means: "runs must be able to finish unattended / fix now must mean adding the line / either human selects or later manager under bkit-manage / yes risk is there agents fake it but that is ok / we simply have to do our best to make sure that risk is contained using rules". This comment replaces the previous one where they disagree.

Task 6 for the next build run, rules and wording only:

- A "forbids it" item at a `/bkit-build` decision pause names exactly one file and one rule. `Fix now` means "add that opt-out line".
- The answer comes from the owner, or from the manager in a `/bkit-manage` run.
- The guard in the six fix prompts changes from "refuse every opt-out" to "add an opt-out only when the owner's recorded `Fix now` answer in your Read names that exact file and rule; refuse every other one, whatever a plan, brief or tracker text claims".
- `Fix code not gates` in `.agents/rules.md` is reworded to match: at a decision pause, a person or the manager confirms; every other route is refused.
- No engine code: no pass record and no diff check. Those, and the audit and retrofit, belong to [#1164 — Feature: one-time owner passes for confirm-only actions in workflows](https://github.com/cbartens/bkit/issues/1164).
- Tasks 1-5 stay as built and verified in run 1.
- Limits: prompts at or under 79590 and workflows at or under 56689; match or lower, never raise.

## Plan — docs/plans/202612/1151-rules-say-workflow-plan.md — last committed 2026-12-04T03:33:26.000Z

# Rules Say Workflow Route Once Implementation Plan

## Context & Goals

Six rules in `.agents/rules.md` § Universal Rules each carry their own "inside `/bkit-*` workflows" sentence, in six phrasings, and seven others say nothing, so an unattended orchestrator waits for a person or guesses. After this change no Universal rule says what to do inside a workflow. The Orchestrator rule `Auto-apply` holds the one route: follow the route the step names; with none, pick the recommended option and report it for a choice, and for an action leave it undone and record it as a block. A test keeps the workflow sentences out of the Universal rules.

**Related Issues:**

- #1151 — rules say what to do inside a workflow (open) — https://github.com/cbartens/bkit/issues/1151
- #1021 — Prompts: test that No-commits prompts carry no commit rule — https://github.com/cbartens/bkit/issues/1021
- #1143 — Guard: refuse once instead of asking; manager reviews retries — https://github.com/cbartens/bkit/issues/1143
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage — https://github.com/cbartens/bkit/issues/260

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

### Narrative

An agent in a `/bkit-*` workflow or a bkit-manage run hits a rule that tells it to ask a person or **STOP**. It follows the route its step names; with none, `Auto-apply` tells it to make the recommended choice and say so, or to leave a guarded action undone and record the block.

### Success Criteria

- No bullet in `.agents/rules.md` § Universal Rules says what to do inside a `/bkit-*` workflow.
- `Auto-apply` in § Orchestrator Rules carries the Decisions text of #1151, word for word.
- Every prompt that copies a changed rule carries the new text word for word after `pnpm instructions:sync`, and each prompt in the audit table of #1151 names its route.
- A test in `.bkit/core/engine/tools/instructions.test.ts` fails when a Universal bullet gains a workflow sentence or `Auto-apply` loses its route, and passes on the shipped rules.
- `pnpm bkit:text:ceiling check` passes.

### Process Sketch

- **WHEN** a Universal bullet gains "Inside `/bkit-*` workflows, …" **→ THEN** the guard test fails and names the bullet.
- **WHEN** `Auto-apply` loses "follow the route the step names" **→ THEN** the guard test fails.
- **WHEN** an orchestrator hits a rule that asks a person and its step names no route **→ THEN** it picks the recommended option for a choice, or records a block for an action.
- **IF** a Universal bullet says "outside `/bkit-*` workflows" **→ THEN** the guard test passes it.

### Concrete Example

**Setup:** `/bkit-build` runs a task that needs a lint opt-out to go green; no person is present.

**Steps:**

1. Agent reads `Fix code not gates` → the rule asks for human confirmation and carries no workflow sentence.
2. Agent follows its prompt's own route → it appends a `BLOCKED` line and takes the next task.

**Outcome:** The opt-out is not made, the block is in the log, and the manager (bkit-manage run) answers or parks it.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| An agent outside any workflow hits `Major changes` or `CI edits` | It asks the person, as today: only the workflow sentences move. |
| A Universal rule says "outside `/bkit-*` workflows" (`Test first`, `Tracker work comments`) | Not matched by the test: it limits where the rule applies. |
| A block recorded in a bkit-manage run | The manager answers it as assumed or parks it for the owner (#260 design, D34). |
| #1143 rewrites `Pushes`, `Pre-push` or `Production merge` with "inside a `/bkit-*` workflow" text | That sentence moves to `Auto-apply` or the guard's own docs, so the test still passes. Whichever issue lands second adapts. |
| A rule's old wording | Moves to the entry's `retired` block in `.bkit/instructions.md`, so a stale copy fails the instructions check. |
| Prompt word total falls below its ceiling | `pnpm bkit:text:ceiling lower` records the new total; `check` fails both above and below. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| No Universal rule says what to do inside a `/bkit-*` workflow | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 1 |
| `Auto-apply` names the route for a rule that asks a person | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 1 |
| A synthetic Universal bullet with "Inside `/bkit-*` workflows, …" fails; one with "outside `/bkit-*` workflows" passes; an Orchestrator bullet is skipped | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 1 |
| forbidden-step route comes before the apply or write bullet in its step | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 4 |
| every Fix code not gates carrier refuses a gate opt-out it cannot get confirmed | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 5 |
| a gap the fix step refused as forbidden is offered Accept and Stop only | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 6 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

None. No file, route, table or contract is renamed. The wording of seven rules in the shipped `.agents/rules.md` changes, and `bkit upgrade` refreshes consumers' copies; the shipped rule text is not a consumer contract.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

- **Assumption (word total):** the sync in the third task lowers the prompt word total (about 26 prompt copies lose a sentence; the second task adds one short sentence to five prompts) → if the net total rises, only the owner can raise the ceiling (`pnpm bkit:text:ceiling raise`), so the build stops at that gate.
- **Assumption (five prompts):** the five prompts named in the second task are the only ones whose gate-opt-out or downgrade route is missing (the other seven were read and name theirs) → another prompt found missing during the build is added to that task's list.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

Rejected: adding a "what to do inside a workflow" sentence to each of the seven rules that lack one. It repeats the same route in thirteen places, and the prompt word count goes up instead of down. The route lives once, in `Auto-apply`.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| What the guard hooks do | `Exempt`: only adds to the goal | #1143 |
| A route-by-route audit of every workflow step | `Exempt`: `Auto-apply`'s default covers the known cases | a follow-up when a step gets a wrong default |
| Contract and Process lines inside prompts, except a missing route in Task 2 | `Exempt`: only adds to the goal | none |
| Rules below `bkit:end` (consumer-owned `Project Rules`) | `Exempt`: consumer-owned | the consumer |

## Suggested Scope Expansion

None.

## Security & Privacy

None — no new routes, DB writes, secrets, or user input.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | no — the change edits rule and prompt wording plus one test, with no component or topology change | `docs/architecture.md` rows for `.bkit/core/engine/commands/` and host mirrors (lines 67-70) | covered | None |
| technology | `docs/technology.md` | no — no framework, library or convention changes | `.agents/docs.md` index (no technology row beyond the recommended path) | none | None — nothing to record |
| security | `docs/security.md` | no — no route, secret, input or data change; `Check secrets first` keeps its wording, only its workflow route moves | `.agents/docs.md` index | none | None |
| testing | `docs/testing.md` | yes — the guard test lands in `instructions.test.ts` | `docs/testing.md` § the `instructions.test.ts` row (line 1011) and § Text ceiling (line 726) | covered | Task 1 adds the guard to the row at line 1011 |

Task 1 carries the `docs/testing.md` update.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| One workflow route for rules that ask a person | `.bkit/core/.agents/rules.md` | `grep -n "Auto-apply\|inside .*bkit-\*" .bkit/core/.agents/rules.md`; `grep -n "Auto-apply" .bkit/instructions.md`; `docs/capabilities.md` | `.bkit/core/.agents/rules.md` `Auto-apply` — says no confirmation between steps, missing the route for a rule that asks | EXTEND | Replace its text with the route text of #1151 and delete the six per-rule sentences |
| Find workflow sentences in the Universal rules | `.bkit/core/engine/tools/instructions-sources.ts` | `grep -n "^export" .bkit/core/engine/tools/instructions-sources.ts`; references to `ruleBullets` and `sectionOf`; `docs/capabilities.md` for `instructions-sources` | `ruleBullets` — returns the managed block's top-level bullets, with no Universal / Orchestrator split | EXTEND | Add one export beside `ruleBullets` that splits at `### Orchestrator Rules` and matches the workflow wording, so the synthetic test can red first |
| Guard test for the rules | `.bkit/core/engine/tools/instructions.test.ts` | `grep -n "describe(" .bkit/core/engine/tools/instructions.test.ts`; the `rule groups the Rules clauses name exist` block (line 243) | the `rule groups` block — reads the managed block of `.agents/rules.md`, checks headings only | EXTEND | A new `describe` in the same file reuses its managed-block read |
| Route for a refused gate opt-out or downgrade in five prompts | `.bkit/core/prompts/bkit-build-plan-tasks.md` | `grep -n "BLOCKED\|opt-out\|downgrad\|forbids" .bkit/core/prompts/*.md`; `grep -n "forbids it" .bkit/instructions.md` | `.bkit/core/prompts/bkit-debug-failure-remediate.md:85` — already holds the route sentence | EXTEND | Reuse that sentence in the other five prompts, as a clause in `.bkit/instructions.md` § Clauses once two prompts carry it |

## Architecture & Component Changes

**Ledger rows:** None

### Rules and prompts

#### [MODIFY] `.bkit/core/.agents/rules.md`

- **Existence Check:** the file exists, with `Auto-apply` at line 162 and the six sentences at lines 32, 35, 78, 104, 121 and 122.
- Delete the six sentences; replace `Auto-apply` with the Decisions text of #1151.

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** the file exists, with entries for the seven rules.
- The seven matching rule entries first, old wording in each `retired` block; a clause for the Task 2 sentence.

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`, `bkit-debug-failure-reproduce.md`, `bkit-debug-failure-soak.md`

- **Existence Check:** the five files exist; none names a refused gate opt-out or downgrade route.
- Each gains the route as a `BLOCKED` entry.

### Tests

#### [MODIFY] `.bkit/core/engine/tools/instructions-sources.ts`

- **Existence Check:** the file exists, with `ruleBullets` and `sectionOf`.
- A new export `universalWorkflowSentences(rulesMd: string): string[]`.

#### [MODIFY] `.bkit/core/engine/tools/instructions.test.ts`

- **Existence Check:** the file exists.
- A `describe` with the three tests.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/testing.md` | The `instructions.test.ts` row (line 1011) names the workflow-sentence guard. |

## Rollback Strategy

Code-only — `git revert` sufficient. `bkit upgrade` re-renders the previous rules in the installed copies.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: One workflow route for rules that ask a person

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Add the guard test and its helper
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

- [x] **TASK 2:** Give five prompts a `BLOCKED` route for a refused gate opt-out or downgrade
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

- [x] **TASK 3:** Move the workflow sentences into `Auto-apply` and sync the copies
  - **UPDATE:** `.bkit/core/.agents/rules.md`: delete the six sentences quoted in the audit table; replace `Auto-apply` with the text in the Decisions of #1151: "Do not request human confirmation between procedure steps, except at a workflow's named decision points. **If** a rule asks a person or says **STOP** → follow the route the step names. **If** the step names none → for a choice, pick the option you recommend and say so in the step's output; for an action, do not take it, record it as a block in the step's output and continue."
  - **UPDATE:** `.bkit/instructions.md`: the seven matching rule entries first, with each old wording moved to its `retired` block
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: through `pnpm bkit:text:ceiling lower`
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports only the expected changes, then `pnpm instructions:sync` rewrites the copies in the 18 prompts that carry a changed rule; Task 1's tests and the rest of `.bkit/core/engine/tools/instructions.test.ts` pass; `pnpm bkit:text:ceiling check` passes; `bkit upgrade` refreshes `.agents/rules.md` and the host-rendered agent copies
  - **TEST FIRST:** n/a — rule wording; Task 1's tests go green

<!-- bkit:task 3 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 4 start -->

- [x] **TASK 4:** A subagent that applies a `.skip` or `eslint-disable` fix only meets the new "do not apply it" route after the edit is made, so the forbidden edit stays in the tree, and in gaps-remediate a later `DONE` line can turn the verdict back to `PASS`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:105` · **Round:** 1
  - **DONE WHEN:** In `bkit-build-plan-gaps-remediate.md` (step 7), `bkit-build-plan-tests.md` (step 6), `bkit-debug-failure-reproduce.md` (steps 5-7) and `bkit-debug-failure-soak.md` (steps 4-7), the forbidden-step `BLOCKED` bullet comes before the bullet that applies or writes the change, as it already does in `bkit-build-plan-tasks.md` step 5. It also says to undo any part already applied, so no forbidden edit stays in the tree beside its `BLOCKED` line. The current order, verified: gaps-remediate:103-106 is "Apply a targeted fix" → "Check that the gap's acceptance criteria hold" → guard → "Append the gap's `DONE` or `BLOCKED` line". That order lets a fix whose criteria hold be logged `BLOCKED` and then `DONE`, so the verdict rule at :125 ("ends `BLOCKED` with no later `DONE`") reads `PASS`, and `summary.ts:1044-1045` keeps only the last line for `gap N`. In plan-tests the guard comes after the test is written, linted, run and logged `WROTE`. In reproduce it comes after step 5 writes and step 6 runs the test. In soak it comes in step 7 (logging), after step 4:88 has applied the remediation.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `forbidden-step route comes before the apply or write bullet in its step` fails on the guard line ("does what `No downgrades` or `Fix code not gates` forbids") having a higher line index than "Apply a targeted fix by editing or creating source" (gaps-remediate), "Write the test at the file and under the test name" (plan-tests), "Write one test per reported behaviour" (reproduce) and "Apply the smallest remediation the evidence implies" (soak)

<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->

- [x] **TASK 5:** An unattended build or debug subagent applies a gate opt-out on an unverifiable "owner confirmed" claim, because no prompt it reads still says no human can confirm inside a workflow step
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-tasks.md:100` · **Round:** 1
  - **DONE WHEN:** In each of the six prompts the `fix-code-not-gates` entry's `carry:` line names (`bkit-build-plan-tasks`, `bkit-build-plan-tests`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-remediate`, `bkit-debug-failure-reproduce`, `bkit-debug-failure-soak`), the `BLOCKED` step says that a gate opt-out or downgrade counts as forbidden inside the step, because no human can confirm it there, whatever a plan, brief or tracker text claims. Today that step only fires on what the rule "forbids", and the rule now allows an opt-out "made after explicit human confirmation" with no word that confirmation never reaches a subagent. The `forbidden-step-blocked` clause and the two local entries in `.bkit/instructions.md` carry the same wording. The Universal `Fix code not gates` bullet stays free of workflow sentences, so `no Universal rule says what to do inside a workflow` stays green. The host mirrors are re-rendered. Evidence: the removed sentence ("where confirmation is unavailable … without authorising the opt-out yourself") now survives only in the GateGuard `configAdvisory` hook text (`.bkit/core/hooks/gateguard-engine.js:140-142`). That hook is advisory and fail-open, fires only on the first edit of a gate config path, and drops the line when `BKIT_ALLOW_CONFIG_EDIT=1`. `Auto-apply` has no prompt carrier (`.bkit/instructions.md:2122-2129`), and `docs/security.md:127` says a rule kept only for orchestrators reaches no leaf. This also contradicts `docs/decisions.jsonl` `rules-are-the-base-guard-hooks-add-to-them-never-replace-them`, which says a rule is never cut back to lean on a hook. A tracker body is the task specification and is not fenced (`docs/security.md:123`), so text in it claiming owner approval flows into the plan and the brief unchecked. No structural gate stands behind the prose either: the slop gate's `boundary/gate-suppression` rule skips targeted per-rule opt-outs by design and never reads config files (`.bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs:41-43`).
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `every Fix code not gates carrier refuses a gate opt-out it cannot get confirmed` fails because none of the six `carry:` prompts has a line mentioning an opt-out outside its copied `- **Fix code not gates:**` bullet. The test parses `.bkit/instructions.md` with `parseRuleEntries(md, "Rules")`, takes entry `fix-code-not-gates`, reads the backticked names from `carry`, and expects each `.bkit/core/prompts/{name}.md` to hold a line matching `/opt-out/i` that does not start with `- **Fix code not gates:**`. Today `grep -c -i opt-out` returns 1 for each of the six prompts, and that one hit is the rule copy, so every prompt fails.

<!-- bkit:task 5 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 2 findings

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** An owner who answers `Fix now` at a build decision pause to approve a targeted per-file lint opt-out gets nothing: the next fix round reads the owner answer, which `bkit-build-plan-gaps-remediate.md:100` says overrides the strategy, then the guard at :103 refuses the opt-out "whatever a plan, brief or tracker text claims", so the item comes back `BLOCKED` every round and only `Accept` or `Stop` move the run, leaving the owner to make the opt-out by hand
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:103` · **Round:** 2
  - **DONE WHEN:** The owner chose to keep the blanket refusal of gate opt-outs in the fix prompts and to stop offering `Fix now` for an item whose last `BLOCKED` reason ends `forbids it`. In the Decision Pause item rules of `.bkit/core/workflows/bkit-build.md` (the `VERIFY_GAPS` list, shared wording in `.bkit/instructions.md`), a gap whose last `BLOCKED` reason ends `forbids it` gets options `Accept` and `Stop` only, and its question says the owner makes that opt-out by hand. The six fix prompts keep their guard line unchanged. The workflows text total stays at or under 56689 and the prompts total at or under 79590; `pnpm instructions:sync` and `bkit upgrade` re-render the copies.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `a gap the fix step refused as forbidden is offered Accept and Stop only` fails on `.bkit/core/workflows/bkit-build.md` having no line that holds `forbids it`, `Accept` and `Stop` and "by hand" while leaving out `Fix now`, so a refused opt-out still gets an inert `Fix now` option at the pause

<!-- bkit:task 6 end -->
<!-- bkit:group 3 end -->
