# Brief: group 1 — Verifier reads the ceiling file as the owner's record

Plan: Verifiers flag the owner's word-limit raise as unrecorded Implementation Plan

## Why and what

### Context

The build verifier reports an owner's word-limit raise as an unrecorded owner action with `Fixable: false`, because it looks only for an owner `decision-answer` row or a `docs/decisions.jsonl` row. The only writer of the raise is `pnpm bkit:text:ceiling update --reason "…"`, which stores the owner's `reason` in `scripts/gate/bkit-text-ceiling.json`. On #885 this cost a holistic round and a restart.

**Related Issues:**

- #1215 — Verifiers flag the owner's word-limit raise as unrecorded (open) — https://github.com/cbartens/bkit/issues/1215
- #885 — Necessity and simplicity across design and review (closed) — https://github.com/cbartens/bkit/issues/885
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage (open) — https://github.com/cbartens/bkit/issues/260

---

### Narrative

When a build's wording goes over the word limit, the owner raises it himself with `pnpm bkit:text:ceiling update --reason "…"`. The build verifier then reads the changed `scripts/gate/bkit-text-ceiling.json` as the owner's record of that raise, and does not report it as a gap.

### Success Criteria

- The build verifier treats a raise in `scripts/gate/bkit-text-ceiling.json` that carries a `reason` as recorded by the owner, and never reports it as a gap.
- A ceiling raise with no `reason` change is still reported, because it does not look like the owner's command.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Changing who may raise the limit | Exempt: the owner still runs `update` himself; the issue does not ask for it | not planned |
| Writing an owner row to the run's status file from `update` | Exempt: the line meets the Success Criteria without it | not planned |

## Where it fits

- Group 1: Verifier reads the ceiling file as the owner's record — this group
  - TASK 1: Tell the verifier the ceiling file is the owner's record — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Tell the verifier the ceiling file is the owner's record
  - **READ:** `scripts/gate/bkit-text-ceiling.mjs`: `update` is owner-only and writes the per-tier `reason`; `lower` rewrites without a reason
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-verify.md`: one bullet in step 9 saying a raise in `scripts/gate/bkit-text-ceiling.json` that carries a changed `reason` is the owner's record of the raise, never an unrecorded owner action; a lowered ceiling, and a raise with no `reason` change or a still-unraised file that a task needs, keep their gap status; words cut elsewhere in the prompt per Q1
  - **UPDATE:** `.bkit/instructions.md`: the prompt text re-synced by `pnpm instructions:sync`
  - **DONE WHEN:** the bullet is in `.bkit/core/prompts/bkit-build-plan-verify.md` and names `scripts/gate/bkit-text-ceiling.json`, `reason`, the lowered case and the unchanged-file case; `pnpm instructions:sync` leaves `.bkit/instructions.md` matching; `pnpm bkit:text:ceiling check` passes with no `update` run by an agent; the installed copies are re-rendered and `bkit check` reports no drift
  - **TEST FIRST:** n/a — agent-read wording only (`.agents/rules.md` `Test first`: rewording text only an agent reads is not a behaviour change)

<!-- bkit:task 1 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Verifier treats a `reason`-carrying raise in the ceiling file as the owner's record | `.bkit/core/prompts/bkit-build-plan-verify.md` | `grep -rln 'text-ceiling\|text:ceiling' .bkit/core .bkit/instructions.md docs/*.md .agents/rules.md`; `grep -n -i 'owner\|decision-answer\|decision record' .bkit/core/prompts/bkit-build-plan-verify.md`; `grep -rn -i unrecorded` over `.bkit/core` and `.bkit/instructions.md` | `.bkit/core/prompts/bkit-build-plan-verify.md` — step 9 already says a gap a supplied decision record accepts is no gap, missing the ceiling file as a second owner record; no other prompt mentions the ceiling file, so no shared clause exists | EXTEND | Add one bullet beside the decision-record bullet in step 9 |

### Architecture entries

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-verify.md`

- **Existence Check:** the file exists (159 lines; step 9 holds the decision-record bullet at line 103).
- Add one bullet under step 9, after the decision-record bullet. Its meaning: a raise in `scripts/gate/bkit-text-ceiling.json` that carries a changed `reason` is the owner's record of the raise (only `update` writes it, owner only), so it is no gap; name the file in `Notes`. A lowered ceiling is no gap. A raise with no `reason` change, or a task that needs a raise while the file is unchanged, is still a gap.
- Word budget per Q1: with the default A), cut at least as many words from this prompt as the bullet adds, without dropping a rule, then settle the record with `pnpm bkit:text:ceiling lower` if the total ends below its ceiling.

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** the file exists; it carries the prompt text, rewritten by `pnpm instructions:sync`.
- Re-synced from the prompt change by `pnpm instructions:sync`, never edited by hand.
