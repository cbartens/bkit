# Plans Carry the Issue's Out of Scope Items Word for Word Implementation Plan

## Context & Goals

When `/bkit-plan` writes a plan for a change issue that has an `Out of Scope` section, the plan's `Out of Scope` lists each of those items word for word, so the build challenge reviewers ([#1177](https://github.com/cbartens/bkit/issues/1177)) judge findings against the non-goals the owner wrote. The one shared clause `plan-out-of-scope` in `.bkit/instructions.md` § Clauses carries the instruction to every prompt that uses it.

**Related Issues:**

- #1178 — Plans carry the issue's Out of Scope items word for word — https://github.com/cbartens/bkit/issues/1178
- #1177 — Build challenge: judge each finding against the plan's goal (sibling, reads the goal sections this plan fills) — https://github.com/cbartens/bkit/issues/1177
- #1077 — Manage: v6.3 milestone (run order) — https://github.com/cbartens/bkit/issues/1077

---

## Acceptance Scenario

### Narrative

When `/bkit-plan` writes a plan for a change issue that has an `Out of Scope` section, the plan's `Out of Scope` lists each of those items word for word. The build challenge reviewers, who judge each finding against the plan's goal sections, then judge against the non-goals the owner actually wrote.

### Success Criteria

1. The plan writer's `Out of Scope` instruction tells it to copy each item of the issue's `Out of Scope` section into the plan's `Out of Scope` word for word, as an `Exempt` row, alongside any rows of its own. Today `.bkit/core/prompts/bkit-plan-generate.md:45` copies `Narrative` and `Success Criteria` word for word, and `:50` says nothing about the issue's non-goals.
2. The instruction lives in one shared clause in `.bkit/instructions.md` § Clauses and reaches every prompt that uses it through `pnpm instructions:sync`.
3. A dogfood `/bkit-plan` run on an issue with an `Out of Scope` section shows every issue item in the plan's `Out of Scope`.

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The `Out of Scope` clause names the issue's `Out of Scope` section as a word-for-word source | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 1 |
| plan-out-of-scope sends an issue item that plan work needs to the runbook | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 3 |
| plan-out-of-scope never drops a needed issue Out of Scope item without a record | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 4 |
| plan-out-of-scope keeps an issue item that waives a docs/security.md control out of the Exempt rows | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 5 |
| bkit-plan-scope-check flags an Exempt row that waives a docs/security.md control as CRITICAL | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 5 |

---

## Out of Scope

Each item below is copied word for word from the issue's `Out of Scope` section.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Plans made on the fly when a build starts without a plan: [#1177 — Build challenge: judge each finding against the plan's goal](https://github.com/cbartens/bkit/issues/1177) Q4 A already makes that conversion copy the issue's `Narrative`, `Success Criteria` and `Out of Scope`. | No `Success Criteria` row or `Derived Test Matrix` row needs it: this plan changes the instruction `/bkit-plan` follows, and the build's on-the-fly conversion is a different step. | #1177 |
| How the build challenge reads the goal sections: #1177. | No `Success Criteria` row or `Derived Test Matrix` row needs it: this plan changes what the plan holds, not how the challenge reads it. | #1177 |

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — source-to-mirror layout: edits start in `.bkit/core/` and `.bkit/instructions.md`, installed copies come from `upgrade` | `docs/architecture.md` § File placement | covered | None |
| technology | `docs/technology.md` | yes — TypeScript and vitest conventions for the new test case | `docs/technology.md` § Conventions | covered | None |
| security | `docs/security.md` | no — wording change in agent prompts; no input, auth or secret path moves | none | none | None |
| testing | `docs/testing.md` | yes — a new case in an existing unit test file | `docs/testing.md` § Test first, § Repository test patterns (the `tools/instructions.test.ts` row) | covered | Task 2 updates that row to name the clause |
| data-schema | `docs/data-schema.md` | no — no database | none | none | None |
| design | `docs/design.md` | no — no UI | none | none | None |
| observability | `docs/observability.md` | no — no logging change | none | none | None |
| deployments | `docs/deployments.md` | no — no CI or release change | none | none | None |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Plan writer copies the issue's `Out of Scope` items word for word | `.bkit/instructions.md` | `rg -n "Out of Scope" .bkit/instructions.md .bkit/core/prompts/bkit-plan-generate.md`, `git grep -l "Plan work is in scope by default"`, `.bkit/core/.bkit/trackers.md` § Issue shapes | `.bkit/instructions.md` `### plan-out-of-scope` (carried by `bkit-plan-generate`, `bkit-plan-review-1`, `bkit-plan-scope-check`, `bkit-plan-update`) — covers the `Exempt` rule, missing the issue's `Out of Scope` section as a source | EXTEND | Add the issue-source sentence to the clause text, move the old text into its `retired` block, and let `pnpm instructions:sync` fan it out |
| Test for the clause's new wording | `.bkit/core/engine/tools/instructions.test.ts` | `rg -n "describe\(\"the plan-runbook-tasks clause" .bkit/core/engine/tools/instructions.test.ts`, references to `clause(` and `checkClauses` | `describe("the plan-runbook-tasks clause")` — the model: text, `retired`, each carrier prompt, `carriersLine`, `checkClauses` | EXTEND | Add a `describe("the plan-out-of-scope clause")` block beside it using the same helpers |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: The Out of Scope clause and its installed copies

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Add the issue's `Out of Scope` section as a word-for-word source in the `plan-out-of-scope` clause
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

- [x] **TASK 2:** Refresh the installed copies and the testing doc
  - **UPDATE:** `docs/testing.md`: the `.bkit/core/engine/tools/instructions.test.ts` row (:1014), add that `plan-out-of-scope` names the issue's `Out of Scope` section as a word-for-word source, reaches the four plan prompts and retires the old text
  - **UPDATE:** `.claude/agents/bkit-plan-generate.md`: refreshed through `pnpm tsx .bkit/core/engine/cli.ts upgrade`, with the same four agents under `.agents/plugins/bkit/agents/`, `.cursor/agents/`, `.opencode/agents/` and `.codex/agents/*.toml`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `git grep -l "Plan work is in scope by default"` lists the four prompts and their host copies, all holding the new sentence; `pnpm tsx .bkit/core/engine/cli.ts check` reports no drift; `pnpm bkit:text:ceiling check` prints ok
  - **TEST FIRST:** n/a — installed-copy refresh and a docs row, no behaviour change; the clause's behaviour is tested in TASK 1

<!-- bkit:task 2 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 3 start -->

- [x] **TASK 3:** An issue `Out of Scope` item that the design or a `Success Criteria` row pulls back into scope must be copied as an `Exempt` row yet may not be `Exempt`, and the trimmed clause no longer says required parked work belongs in the runbook, so the plan parks required work or review flips the row until the run stops for the owner
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/instructions.md:4140` · **Round:** 1
  - **DONE WHEN:** `plan-out-of-scope` says which rule wins when a `Success Criteria` row, `Derived Test Matrix` row or design item needs an issue `Out of Scope` item (it is runbook work, not a copied `Exempt` row), says again that required parked work belongs in the runbook, reaches the four plan prompts through `pnpm instructions:sync`, and `pnpm bkit:text:ceiling check` prints ok
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `plan-out-of-scope sends an issue item that plan work needs to the runbook` fails on the clause text holding no `belongs in the runbook` and a `Copy each item of the issue's` sentence with no `unless` / `except` carve-out

<!-- bkit:task 3 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 2 findings

<!-- bkit:task 4 start -->

- [x] **TASK 4:** The plan writer derives its own `Derived Test Matrix` row that touches an owner's issue `Out of Scope` item, and the `except what ... needs` carve-out drops that whole item from the plan with no open question and no record, so the runbook does work the owner wrote this change must not do and the build challenge reviewers never see that non-goal
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/instructions.md:4140` · **Round:** 2
  - **DONE WHEN:** The owner chose direction B at Decision Pause 1-1 (Q1): an issue `Out of Scope` item that a `Success Criteria` row, `Derived Test Matrix` row or design item needs stays runbook work, and the plan still copies that item word for word into its `Out of Scope` section, in a row marked `pulled in` that names the row or item needing it, so the build challenge reviewers still see the owner's boundary. `plan-out-of-scope` (`.bkit/instructions.md:4140`) says this: every issue item is copied word for word, an item nothing needs as an `Exempt` row and an item plan work needs as a `pulled in` row naming what needs it; a `pulled in` row is not `Exempt` and gets no `docs/deferrals.jsonl` row; required parked work still belongs in the runbook. The clause reaches the four plan prompts through `pnpm instructions:sync`, `.bkit/core/engine/tools/instructions.test.ts` passes whole (the round 1 test `plan-out-of-scope sends an issue item that plan work needs to the runbook` included), installed mirrors are re-rendered with `pnpm tsx .bkit/core/engine/cli.ts upgrade`, and `pnpm bkit:text:ceiling check` prints ok.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `plan-out-of-scope never drops a needed issue Out of Scope item without a record` fails on the clause's copy sentence holding no `pulled in` marking: an issue item that plan work needs is left out of the plan's `Out of Scope` with no row. The test asserts the clause text says such an item is still copied word for word in a row marked `pulled in` that names the row or item needing it.

<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->

- [x] **TASK 5:** A commenter on an enrolled issue posts an `Out of Scope` list naming a control `docs/security.md` requires (say, authorization on a new route); under `Input dates` the newer text wins, the plan writer copies the item word for word as an `Exempt` row, every build brief then lists the control as out of scope, and a deferral of the missing control clears triage as pre-declared — accepted by owner
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/prompts/bkit-plan-generate.md:50` · **Round:** 2
  - **DONE WHEN:** The owner has chosen, because no agent can settle it: the fix narrows #1178 Success Criterion 1 (copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row) for security items, and the open deferral `1178-plans-carry-issue-challenge-security-nongoal-exempt` (`reason` `needs-decision`) already asks for that choice. Options: A) keep the rule and accept that issue text can waive a `docs/security.md` control; B) the `plan-out-of-scope` clause (`.bkit/instructions.md:4140`, synced to `bkit-plan-generate`, `bkit-plan-review-1`, `bkit-plan-scope-check` and `bkit-plan-update`) never copies as `Exempt` an item that would switch off a control `docs/security.md` requires, and raises it as an open question whose `Default if unanswered` keeps the control in scope; `.bkit/core/prompts/bkit-plan-scope-check.md` step 11 (`:77`) reports an `Exempt` row that waives such a control as `CRITICAL`. For B, both tests below pass. Why the round-2 text still leaves it open: the carve-out TASK 3 added (`except what a Success Criteria, Derived Test Matrix row or design item needs`) names no security source. The plan input carries every non-generated issue comment with no author (`issueParts`, `.bkit/core/engine/commands/workflow/issues.ts:165-170`; `## Issue comment — posted {at}` headings, `.bkit/core/engine/commands/workflow/workflows.ts:2515`), and `bkit-plan-generate.md:33` lets the newer section win, so anyone who can comment on the issue, or its author editing the body after enrollment, supplies the items. A copied row reaches every build agent through the brief (`BRIEF_SECTIONS`, `.bkit/core/engine/commands/workflow/context.ts:1045`). `declares()` (`.bkit/core/engine/commands/workflow/ledgers.ts:2885-2902`) counts a deferral reference that contains any backticked span of 8 or more characters from that row (for example `src/server` inside `src/server/auth.ts`) as pre-declared, so the `own-declaration` test (`:2993`) fails and the deferral never buckets `Lazy`. Severity stays MEDIUM under `.agents/rules.md` § Threat model: an outside party or loose owner wording triggers it, with no deliberate bypass. Cross-reference: `docs/security.md` § Untrusted Content & Prompt Injection says tracker bodies go unfenced as the task specification and prose is only defence-in-depth; the plan's Documentation Consultation marks security `no — ... no input ... path moves`, which this path contradicts.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `plan-out-of-scope keeps an issue item that waives a docs/security.md control out of the Exempt rows` fails on `clause("plan-out-of-scope").texts[0]` holding no `docs/security.md`, so an issue non-goal that switches off a required control is still copied as an `Exempt` row
    - `.bkit/core/engine/tools/instructions.test.ts` `bkit-plan-scope-check flags an Exempt row that waives a docs/security.md control as CRITICAL` fails on `.bkit/core/prompts/bkit-plan-scope-check.md` holding no `docs/security.md` anywhere, since step 11 checks `Out of Scope` rows only against the clause

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [x] **TASK 6:** The plan scope checker still requires every `Out of Scope` row to be `Exempt` and calls required work parked out of scope `CRITICAL`, so it flags each `pulled in` row TASK 4 tells the plan writer to keep, and the plan update step then drops or flips that row
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-plan-scope-check.md:77` · **Round:** 2
  - **READ:** `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-verify-3-2.md`: the TASK 4 gap line
  - **UPDATE:** `.bkit/instructions.md`: the `[finish-over-deferrals]` sentence (:12241) for `bkit-plan-scope-check` step 11, so it accepts an `Out of Scope` row that is `Exempt`, or `pulled in` and names what needs it with that work in the runbook; required work parked out of scope with neither stays a `Blocking` deferral → `CRITICAL`
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-scope-check.md`: step 11 (:77), rewritten through `pnpm instructions:sync` after the report run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` shows only that change
  - **UPDATE:** `.claude/agents/bkit-plan-scope-check.md`: refreshed through `pnpm tsx .bkit/core/engine/cli.ts upgrade`, with its copies under `.agents/plugins/bkit/agents/`, `.cursor/agents/`, `.opencode/agents/` and `.codex/agents/*.toml`
  - **DONE WHEN:** step 11 of `.bkit/core/prompts/bkit-plan-scope-check.md` and its mirrors accept a `pulled in` row that names what needs it and still report required work parked out of scope as `CRITICAL`; a second report run shows nothing left to change; `.bkit/core/engine/tools/instructions.test.ts` passes whole, the pins at :371, :399 and TASK 4's test included; `pnpm bkit:text:ceiling check` prints ok with no `raise`, any added words offset by an equal cut elsewhere in the prompts that keeps their meaning
  - **TEST FIRST:** n/a — agent-only wording in one prompt step; under the #1187 direction such wording gets no new wording test, and the existing `instructions.test.ts` clause and carrier checks cover the sync

<!-- bkit:task 6 end -->
<!-- bkit:group 3 end -->

## Verification Plan

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval.

- [ ] **Step 1:** Run `/bkit-plan` on a change issue whose body has an `Out of Scope` section (success criterion 3). Every item of that section appears in the plan's `Out of Scope`, word for word, as an `Exempt` row.
