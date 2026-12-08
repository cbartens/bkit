# Brief: group 3 — Challenge round 2 findings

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
  - TASK 4: The plan writer derives its own `Derived Test Matrix` row that touches an owner's issue `Out of Scope` item, and the `except what ... needs` carve-out drops that whole item from the plan with no open question and no record, so the runbook does work the owner wrote this change must not do and the build challenge reviewers never see that non-goal — done
  - TASK 5: A commenter on an enrolled issue posts an `Out of Scope` list naming a control `docs/security.md` requires (say, authorization on a new route); under `Input dates` the newer text wins, the plan writer copies the item word for word as an `Exempt` row, every build brief then lists the control as out of scope, and a deferral of the missing control clears triage as pre-declared — accepted by owner — done
  - TASK 6: The plan scope checker still requires every `Out of Scope` row to be `Exempt` and calls required work parked out of scope `CRITICAL`, so it flags each `pulled in` row TASK 4 tells the plan writer to keep, and the plan update step then drops or flips that row — open

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** The plan scope checker still requires every `Out of Scope` row to be `Exempt` and calls required work parked out of scope `CRITICAL`, so it flags each `pulled in` row TASK 4 tells the plan writer to keep, and the plan update step then drops or flips that row
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-plan-scope-check.md:77` · **Round:** 2
  - **READ:** `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-verify-3-2.md`: the TASK 4 gap line
  - **UPDATE:** `.bkit/instructions.md`: the `[finish-over-deferrals]` sentence (:12241) for `bkit-plan-scope-check` step 11, so it accepts an `Out of Scope` row that is `Exempt`, or `pulled in` and names what needs it with that work in the runbook; required work parked out of scope with neither stays a `Blocking` deferral → `CRITICAL`
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-scope-check.md`: step 11 (:77), rewritten through `pnpm instructions:sync` after the report run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` shows only that change
  - **UPDATE:** `.claude/agents/bkit-plan-scope-check.md`: refreshed through `pnpm tsx .bkit/core/engine/cli.ts upgrade`, with its copies under `.agents/plugins/bkit/agents/`, `.cursor/agents/`, `.opencode/agents/` and `.codex/agents/*.toml`
  - **DONE WHEN:** step 11 of `.bkit/core/prompts/bkit-plan-scope-check.md` and its mirrors accept a `pulled in` row that names what needs it and still report required work parked out of scope as `CRITICAL`; a second report run shows nothing left to change; `.bkit/core/engine/tools/instructions.test.ts` passes whole, the pins at :371, :399 and TASK 4's test included; `pnpm bkit:text:ceiling check` prints ok with no `raise`, any added words offset by an equal cut elsewhere in the prompts that keeps their meaning
  - **TEST FIRST:** n/a — agent-only wording in one prompt step; under the #1187 direction such wording gets no new wording test, and the existing `instructions.test.ts` clause and carrier checks cover the sync

<!-- bkit:task 6 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Plan writer copies the issue's `Out of Scope` items word for word | `.bkit/instructions.md` | `rg -n "Out of Scope" .bkit/instructions.md .bkit/core/prompts/bkit-plan-generate.md`, `git grep -l "Plan work is in scope by default"`, `.bkit/core/.bkit/trackers.md` § Issue shapes | `.bkit/instructions.md` `### plan-out-of-scope` (carried by `bkit-plan-generate`, `bkit-plan-review-1`, `bkit-plan-scope-check`, `bkit-plan-update`) — covers the `Exempt` rule, missing the issue's `Out of Scope` section as a source | EXTEND | Add the issue-source sentence to the clause text, move the old text into its `retired` block, and let `pnpm instructions:sync` fan it out |
