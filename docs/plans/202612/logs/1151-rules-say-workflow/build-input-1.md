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
