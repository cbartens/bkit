# Brief: group 2 — Challenge round 1 findings (tests)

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
- Group 2: Challenge round 1 findings — this group
  - TASK 3: An issue `Out of Scope` item that the design or a `Success Criteria` row pulls back into scope must be copied as an `Exempt` row yet may not be `Exempt`, and the trimmed clause no longer says required parked work belongs in the runbook, so the plan parks required work or review flips the row until the run stops for the owner — open

## The work

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** An issue `Out of Scope` item that the design or a `Success Criteria` row pulls back into scope must be copied as an `Exempt` row yet may not be `Exempt`, and the trimmed clause no longer says required parked work belongs in the runbook, so the plan parks required work or review flips the row until the run stops for the owner
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/instructions.md:4140` · **Round:** 1
  - **DONE WHEN:** `plan-out-of-scope` says which rule wins when a `Success Criteria` row, `Derived Test Matrix` row or design item needs an issue `Out of Scope` item (it is runbook work, not a copied `Exempt` row), says again that required parked work belongs in the runbook, reaches the four plan prompts through `pnpm instructions:sync`, and `pnpm bkit:text:ceiling check` prints ok
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `plan-out-of-scope sends an issue item that plan work needs to the runbook` fails on the clause text holding no `belongs in the runbook` and a `Copy each item of the issue's` sentence with no `unless` / `except` carve-out

<!-- bkit:task 3 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The `Out of Scope` clause names the issue's `Out of Scope` section as a word-for-word source | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 1 |
| plan-out-of-scope sends an issue item that plan work needs to the runbook | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 3 |
