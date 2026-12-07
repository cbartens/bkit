## Session Prompt — this run's, newer than everything below

Run `/bkit-build 1178 publish=false` for [#1178 — Plans carry the issue's Out of Scope items word for word](https://github.com/cbartens/bkit/issues/1178), starting from local `dev` at `3f90829b7`. The plan is in the #1178 issue body: a `.bkit/instructions.md` Out of Scope clause, the `bkit-plan-generate.md` prompt change, and TEST FIRST in `instructions.test.ts`.

## Issue description — oldest

### Narrative

When `/bkit-plan` writes a plan for a change issue that has an `Out of Scope` section, the plan's `Out of Scope` lists each of those items word for word. The build challenge reviewers, who judge each finding against the plan's goal sections ([#1177 — Build challenge: judge each finding against the plan's goal](https://github.com/cbartens/bkit/issues/1177)), then judge against the non-goals the owner actually wrote.

### Success Criteria

1. The plan writer's `Out of Scope` instruction tells it to copy each item of the issue's `Out of Scope` section into the plan's `Out of Scope` word for word, as an `Exempt` row, alongside any rows of its own. Today `.bkit/core/prompts/bkit-plan-generate.md:45` copies `Narrative` and `Success Criteria` word for word, and `:50` says nothing about the issue's non-goals.
2. The instruction lives in one shared clause in `.bkit/instructions.md` § Clauses and reaches every prompt that uses it through `pnpm instructions:sync`.
3. A dogfood `/bkit-plan` run on an issue with an `Out of Scope` section shows every issue item in the plan's `Out of Scope`.

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| The `Out of Scope` clause names the issue's `Out of Scope` section as a word-for-word source | Unit | `.bkit/core/engine/tools/instructions.test.ts` |

### Tasks

**TASK 1: Carry the issue's non-goals into the plan**

- **UPDATE:** `.bkit/instructions.md`, the `Out of Scope` clause: add the issue's `Out of Scope` section as a word-for-word source.
- **UPDATE:** `.bkit/core/prompts/bkit-plan-generate.md` and every other prompt carrying the clause, through `pnpm instructions:sync` (check run first, per `.agents/rules.md` § Shared wording sync).
- **UPDATE:** installed mirrors via `pnpm tsx .bkit/core/engine/cli.ts upgrade`.
- **DONE WHEN:** Success Criteria 1-3 hold, and the prompt word totals in `scripts/gate/bkit-text-ceiling.json` are unchanged (cut as many words as the clause adds, in the files edited).
- **TEST FIRST:** a new case in `.bkit/core/engine/tools/instructions.test.ts`, in the style of `the plan-runbook-tasks clause`, fails before the clause change.

### Out of Scope

- Plans made on the fly when a build starts without a plan: [#1177 — Build challenge: judge each finding against the plan's goal](https://github.com/cbartens/bkit/issues/1177) Q4 A already makes that conversion copy the issue's `Narrative`, `Success Criteria` and `Out of Scope`.
- How the build challenge reads the goal sections: #1177.

### Open Questions & Assumptions

- **Assumption:** idea-shape issues (`Constraints and non-goals`) reach a plan through a design, whose `Out of Scope` the plan writer already reads, so only the change shape needs the new source → if plans are made straight from idea issues, the clause should name `Constraints and non-goals` too.

### References

- Found by the #1177 plan run: the assumption "no rule states this word for word" and the Suggested Scope Expansion in `docs/plans/202612/1177-build-challenge-judge-plan.md`.
- Issue shapes: `.bkit/core/.bkit/trackers.md` § Issue shapes (the change shape lists `Out of Scope`).
- Raised during [#1077 — Manage: v6.3 milestone](https://github.com/cbartens/bkit/issues/1077).

## Issue comment — posted 2026-12-06T05:41:11.000Z

**Moved to v6.3 (owner, 6 December 2026).** It completes [#1177 — Build challenge: judge each finding against the plan's goal](https://github.com/cbartens/bkit/issues/1177) for plans written by `/bkit-plan`, so both land in the same release. Board: Ready.

Run order on [#1077 — Manage: v6.3 milestone](https://github.com/cbartens/bkit/issues/1077): `/bkit-build` after the #1177 build lands and before the #1169 build. It runs one at a time with them because all three change the shared prompt word totals in `scripts/gate/bkit-text-ceiling.json`, and #1177 and #1178 both edit plan-writer instructions. This is an ordering choice, not a dependency, so no blocked-by is set.
