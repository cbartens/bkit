# Brief: group 3 — Challenge round 2 findings (tests)

Plan: Plans Carry the Issue's Out of Scope Items Word for Word Implementation Plan

## Why and what

### Context & Goals

When `/bkit-plan` writes a plan for a change issue that has an `Out of Scope` section, the plan's `Out of Scope` lists each of those items word for word, so the build challenge reviewers ([#1177](https://github.com/cbartens/bkit/issues/1177)) judge findings against the non-goals the owner wrote. The one shared clause `plan-out-of-scope` in `.bkit/instructions.md` § Clauses carries the instruction to every prompt that uses it.

**Related Issues:**

- #1178 — Plans carry the issue's Out of Scope items word for word — https://github.com/cbartens/bkit/issues/1178
- #1177 — Build challenge: judge each finding against the plan's goal (sibling, reads the goal sections this plan fills) — https://github.com/cbartens/bkit/issues/1177
- #1077 — Manage: v6.3 milestone (run order) — https://github.com/cbartens/bkit/issues/1077

---

### Narrative

When `/bkit-plan` writes a plan for a change issue that has an `Out of Scope` section, the plan's `Out of Scope` lists each of those items word for word. The build challenge reviewers, who judge each finding against the plan's goal sections, then judge against the non-goals the owner actually wrote.

### Success Criteria

1. The plan writer's `Out of Scope` instruction tells it to copy each item of the issue's `Out of Scope` section into the plan's `Out of Scope` word for word, as an `Exempt` row, alongside any rows of its own. Today `.bkit/core/prompts/bkit-plan-generate.md:45` copies `Narrative` and `Success Criteria` word for word, and `:50` says nothing about the issue's non-goals.
2. The instruction lives in one shared clause in `.bkit/instructions.md` § Clauses and reaches every prompt that uses it through `pnpm instructions:sync`.
3. A dogfood `/bkit-plan` run on an issue with an `Out of Scope` section shows every issue item in the plan's `Out of Scope`.

### Out of Scope

Each item below is copied word for word from the issue's `Out of Scope` section.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Plans made on the fly when a build starts without a plan: [#1177 — Build challenge: judge each finding against the plan's goal](https://github.com/cbartens/bkit/issues/1177) Q4 A already makes that conversion copy the issue's `Narrative`, `Success Criteria` and `Out of Scope`. | No `Success Criteria` row or `Derived Test Matrix` row needs it: this plan changes the instruction `/bkit-plan` follows, and the build's on-the-fly conversion is a different step. | #1177 |
| How the build challenge reads the goal sections: #1177. | No `Success Criteria` row or `Derived Test Matrix` row needs it: this plan changes what the plan holds, not how the challenge reads it. | #1177 |

## Where it fits

- Group 1: The Out of Scope clause and its installed copies — done
  - TASK 1: Add the issue's `Out of Scope` section as a word-for-word source in the `plan-out-of-scope` clause — done
  - TASK 2: Refresh the installed copies and the testing doc — done
- Group 2: Challenge round 1 findings — done
  - TASK 3: An issue `Out of Scope` item that the design or a `Success Criteria` row pulls back into scope must be copied as an `Exempt` row yet may not be `Exempt`, and the trimmed clause no longer says required parked work belongs in the runbook, so the plan parks required work or review flips the row until the run stops for the owner — done
- Group 3: Challenge round 2 findings — this group
  - TASK 4: The plan writer derives its own `Derived Test Matrix` row that touches an owner's issue `Out of Scope` item, and the `except what ... needs` carve-out drops that whole item from the plan with no open question and no record, so the runbook does work the owner wrote this change must not do and the build challenge reviewers never see that non-goal — open
  - TASK 5: A commenter on an enrolled issue posts an `Out of Scope` list naming a control `docs/security.md` requires (say, authorization on a new route); under `Input dates` the newer text wins, the plan writer copies the item word for word as an `Exempt` row, every build brief then lists the control as out of scope, and a deferral of the missing control clears triage as pre-declared — accepted by owner — done

## The work

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** The plan writer derives its own `Derived Test Matrix` row that touches an owner's issue `Out of Scope` item, and the `except what ... needs` carve-out drops that whole item from the plan with no open question and no record, so the runbook does work the owner wrote this change must not do and the build challenge reviewers never see that non-goal
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/instructions.md:4140` · **Round:** 2
  - **DONE WHEN:** The owner chose direction B at Decision Pause 1-1 (Q1): an issue `Out of Scope` item that a `Success Criteria` row, `Derived Test Matrix` row or design item needs stays runbook work, and the plan still copies that item word for word into its `Out of Scope` section, in a row marked `pulled in` that names the row or item needing it, so the build challenge reviewers still see the owner's boundary. `plan-out-of-scope` (`.bkit/instructions.md:4140`) says this: every issue item is copied word for word, an item nothing needs as an `Exempt` row and an item plan work needs as a `pulled in` row naming what needs it; a `pulled in` row is not `Exempt` and gets no `docs/deferrals.jsonl` row; required parked work still belongs in the runbook. The clause reaches the four plan prompts through `pnpm instructions:sync`, `.bkit/core/engine/tools/instructions.test.ts` passes whole (the round 1 test `plan-out-of-scope sends an issue item that plan work needs to the runbook` included), installed mirrors are re-rendered with `pnpm tsx .bkit/core/engine/cli.ts upgrade`, and `pnpm bkit:text:ceiling check` prints ok.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `plan-out-of-scope never drops a needed issue Out of Scope item without a record` fails on the clause's copy sentence holding no `pulled in` marking: an issue item that plan work needs is left out of the plan's `Out of Scope` with no row. The test asserts the clause text says such an item is still copied word for word in a row marked `pulled in` that names the row or item needing it.

<!-- bkit:task 4 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The `Out of Scope` clause names the issue's `Out of Scope` section as a word-for-word source | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 1 |
| plan-out-of-scope sends an issue item that plan work needs to the runbook | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 3 |
| plan-out-of-scope never drops a needed issue Out of Scope item without a record | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 4 |
| plan-out-of-scope keeps an issue item that waives a docs/security.md control out of the Exempt rows | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 5 |
| bkit-plan-scope-check flags an Exempt row that waives a docs/security.md control as CRITICAL | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 5 |
