# Brief: group 2 — Challenge round 1 findings (tests)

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
| Storing the confirmed ceiling beside the `reason`, so a hand raise after the owner's `update` is not waived (challenge round 1, former TASK 5) | Exempt: it needs an agent to hand-edit the ceiling file, which `.agents/rules.md` Project Rules § Threat model rates LOW; the owner re-graded it LOW on 2026-12-14 | `docs/deferrals.jsonl`, reason `low-severity` |

## Where it fits

- Group 1: Verifier reads the ceiling file as the owner's record — done
  - TASK 1: Tell the verifier the ceiling file is the owner's record — done
- Group 2: Challenge round 1 findings — this group
  - TASK 2: A holistic verifier logs the owner's reason-carrying raise as `INTEGRATION: ... — Fixable: false` under step 7, which has no ceiling exemption, so the #885 FAIL and restart happen again — open
  - TASK 3: A build that cuts prompt words and runs the agent-allowed `lower` gets a false gap, because the bullet lists "a lowered ceiling" among the cases that "keep their gap status" — open
  - TASK 4: In a build whose diff passes 10000 lines, `context diff` shows only the 20 largest files, so the verifier never sees the ceiling record's `reason` and falls back to logging the owner's raise — open

## The work

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A holistic verifier logs the owner's reason-carrying raise as `INTEGRATION: ... — Fixable: false` under step 7, which has no ceiling exemption, so the #885 FAIL and restart happen again
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-verify.md:86` · **Round:** 1
  - **DONE WHEN:** step 7 of `.bkit/core/prompts/bkit-build-plan-verify.md` (the `INTEGRATION` gap rules, whose only exemption today is the decision-record bullet at line 86) carries the same ceiling-record exemption as the step 9 bullet at line 105, so a raise that changes a tier's `reason` is never logged as an integration gap. It is worded "no gap", not "not a gap", because the existing test `group-mode verify logs no gap for a test the group gate runs` forbids `not a gap` in the 1500 characters after step 7 starts. The host copies and `.bkit/instructions.md` are re-synced.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `holistic integration step exempts a reason-carrying ceiling raise` fails on the step 7 slice (from ``7. **If** `Mode` = `Holistic` `` to `8. **If** a test-first audit report`) holding no `bkit-text-ceiling.json`. #885 took exactly this path twice: `docs/plans/202612/logs/885-necessity-simplicity-across/build-plan-verify-holistic-1-4.md:58` and `build-plan-verify-holistic-2-1.md:56` log the raise as an `INTEGRATION:` line with `Fixable: false`, not as a step 9 task gap.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A build that cuts prompt words and runs the agent-allowed `lower` gets a false gap, because the bullet lists "a lowered ceiling" among the cases that "keep their gap status"
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-verify.md:105` · **Round:** 1
  - **DONE WHEN:** the bullet says plainly that a lowered ceiling is no gap, because lowering needs no owner (`docs/testing.md:726`). It says this in a sentence of its own, apart from the two cases that stay gaps (a raise with no `reason` change, and a task needing a raise while the file is unchanged). The host copies and `.bkit/instructions.md` are re-synced.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `verify's ceiling bullet says a lowered ceiling is no gap` fails on the bullet's last sentence, which puts "A lowered ceiling" under the same "keep their gap status" predicate as the two gap cases and nowhere says a lowered ceiling is no gap. The plan's Process Sketch and Edge Cases say a lowered ceiling is not a gap. `lower` is the routine path for every word-neutral build (`docs/knowledge.jsonl` key `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`), and this run's own verifier read the bullet as "no gap" with this plan's Edge Cases table in hand, which a later build's verifier will not have.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** In a build whose diff passes 10000 lines, `context diff` shows only the 20 largest files, so the verifier never sees the ceiling record's `reason` and falls back to logging the owner's raise
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-verify.md:105` · **Round:** 1
  - **DONE WHEN:** the bullet tells the verifier to read the record's change with `git diff` over the range that the partial-diff header names, whenever the record is on the header's `not shown whole` list, before it judges the `reason`. The host copies and `.bkit/instructions.md` are re-synced.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `verify reads the ceiling record from git when a partial diff leaves it out` fails because the bullet names no way to the record's change outside the supplied diff. The plan's second assumption says the line cannot be applied if the verifier cannot see the change in the diff. `bkit-text-ceiling.json` is on the `not shown whole` list of 3 of the 8 partial group diffs on record (`docs/plans/202611/logs/1019-git-rules-shell/build-diff-3-2.md`, `build-diff-3-3.md`, `docs/plans/202611/logs/1103-shell-cancellation-test/build-diff-1-1.md`). The cut is `DIFF_GUARD.topFiles` at `.bkit/core/engine/commands/workflow/context.ts:965`, and a holistic diff covers the whole branch, so it crosses the guard more often than a group diff.

<!-- bkit:task 4 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| holistic integration step exempts a reason-carrying ceiling raise | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| verify's ceiling bullet says a lowered ceiling is no gap | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| verify reads the ceiling record from git when a partial diff leaves it out | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |

### Planned tests that already exist

- TASK 2 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `holistic integration step exempts a reason-carrying ceiling raise` — exists at `.bkit/core/engine/audits/workflows/workflow-shape.test.ts:3717`; update that test in place: add expectations, never remove or loosen one
- TASK 3 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `verify's ceiling bullet says a lowered ceiling is no gap` — exists at `.bkit/core/engine/audits/workflows/workflow-shape.test.ts:3729`; update that test in place: add expectations, never remove or loosen one
- TASK 4 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `verify reads the ceiling record from git when a partial diff leaves it out` — exists at `.bkit/core/engine/audits/workflows/workflow-shape.test.ts:3740`; update that test in place: add expectations, never remove or loosen one
