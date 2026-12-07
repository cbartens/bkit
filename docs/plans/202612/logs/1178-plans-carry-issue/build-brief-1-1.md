# Brief: group 1 — The Out of Scope clause and its installed copies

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

- Group 1: The Out of Scope clause and its installed copies — this group
  - TASK 1: Add the issue's `Out of Scope` section as a word-for-word source in the `plan-out-of-scope` clause — open
  - TASK 2: Refresh the installed copies and the testing doc — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add the issue's `Out of Scope` section as a word-for-word source in the `plan-out-of-scope` clause
  - **READ:** `.bkit/core/engine/tools/instructions.test.ts`: the `plan-runbook-tasks` describe block (:324), the model for the new case
  - **READ:** `.bkit/core/prompts/bkit-plan-generate.md`: line 45 (the word-for-word source rule for `Narrative` and `Success Criteria`) and line 50 (the clause)
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: a new `describe("the plan-out-of-scope clause")` with one case that reads `clause("plan-out-of-scope")`, asserts its text names the issue's `Out of Scope` section and `word for word` and `Exempt` row, asserts `entry.retired` holds the old text, asserts each of `bkit-plan-generate`, `bkit-plan-review-1`, `bkit-plan-scope-check` and `bkit-plan-update` contains the text, and asserts `checkClauses(CLAUSES, CORPUS)` reports nothing for the clause
  - **UPDATE:** `.bkit/instructions.md`: `### plan-out-of-scope` (:4134), text block gains the sentence that tells the plan writer to copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, alongside its own rows; the old text moves into the `retired` block. The new sentence is word-neutral: the clause is trimmed by as many words as it adds, because four prompts carry it
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-generate.md`: line 50, rewritten through `pnpm instructions:sync` after the report run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (`.agents/rules.md` § Shared wording sync)
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-review-1.md`: the clause line, through the same `pnpm instructions:sync` run
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-scope-check.md`: the clause line, through the same `pnpm instructions:sync` run
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-update.md`: the clause line, through the same `pnpm instructions:sync` run
  - **DONE WHEN:** the report run shows only the `plan-out-of-scope` change in the four prompts, a second report after `pnpm instructions:sync` shows nothing left to change, the new case in `.bkit/core/engine/tools/instructions.test.ts` and the rest of that file pass, and `pnpm bkit:text:ceiling check` prints ok with `scripts/gate/bkit-text-ceiling.json` unchanged (no `lower`, no `raise`)
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `plan-out-of-scope names the issue's Out of Scope section as a word-for-word source` fails on the clause text lacking "word for word", so the plan writer is never told to copy the issue's non-goals

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Refresh the installed copies and the testing doc
  - **UPDATE:** `docs/testing.md`: the `.bkit/core/engine/tools/instructions.test.ts` row (:1014), add that `plan-out-of-scope` names the issue's `Out of Scope` section as a word-for-word source, reaches the four plan prompts and retires the old text
  - **UPDATE:** `.claude/agents/bkit-plan-generate.md`: refreshed through `pnpm tsx .bkit/core/engine/cli.ts upgrade`, with the same four agents under `.agents/plugins/bkit/agents/`, `.cursor/agents/`, `.opencode/agents/` and `.codex/agents/*.toml`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `git grep -l "Plan work is in scope by default"` lists the four prompts and their host copies, all holding the new sentence; `pnpm tsx .bkit/core/engine/cli.ts check` reports no drift; `pnpm bkit:text:ceiling check` prints ok
  - **TEST FIRST:** n/a — installed-copy refresh and a docs row, no behaviour change; the clause's behaviour is tested in TASK 1

<!-- bkit:task 2 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Plan writer copies the issue's `Out of Scope` items word for word | `.bkit/instructions.md` | `rg -n "Out of Scope" .bkit/instructions.md .bkit/core/prompts/bkit-plan-generate.md`, `git grep -l "Plan work is in scope by default"`, `.bkit/core/.bkit/trackers.md` § Issue shapes | `.bkit/instructions.md` `### plan-out-of-scope` (carried by `bkit-plan-generate`, `bkit-plan-review-1`, `bkit-plan-scope-check`, `bkit-plan-update`) — covers the `Exempt` rule, missing the issue's `Out of Scope` section as a source | EXTEND | Add the issue-source sentence to the clause text, move the old text into its `retired` block, and let `pnpm instructions:sync` fan it out |
| Test for the clause's new wording | `.bkit/core/engine/tools/instructions.test.ts` | `rg -n "describe\(\"the plan-runbook-tasks clause" .bkit/core/engine/tools/instructions.test.ts`, references to `clause(` and `checkClauses` | `describe("the plan-runbook-tasks clause")` — the model: text, `retired`, each carrier prompt, `carriersLine`, `checkClauses` | EXTEND | Add a `describe("the plan-out-of-scope clause")` block beside it using the same helpers |
