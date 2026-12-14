# Brief: group 4 — Planned tests the build took over (tests)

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
- Group 2: Challenge round 1 findings — done
  - TASK 2: A holistic verifier logs the owner's reason-carrying raise as `INTEGRATION: ... — Fixable: false` under step 7, which has no ceiling exemption, so the #885 FAIL and restart happen again — done
  - TASK 3: A build that cuts prompt words and runs the agent-allowed `lower` gets a false gap, because the bullet lists "a lowered ceiling" among the cases that "keep their gap status" — done
  - TASK 4: In a build whose diff passes 10000 lines, `context diff` shows only the 20 largest files, so the verifier never sees the ceiling record's `reason` and falls back to logging the owner's raise — done
- Group 3: Challenge round 2 findings — done
  - TASK 5: On a branch diff over 10,000 lines, holistic verify's Step 7 never reads the omitted ceiling record from git and has no lowered-ceiling exemption, so it still logs the owner's raise (or a lowered ceiling) as `INTEGRATION: ... — Fixable: false` before reaching Step 9 — done
  - TASK 6: On every real partial diff touching the ceiling file, Step 9's partial-diff lookup fails silently because `scripts/gate/bkit-text-ceiling.json` sits past character 13,000 of line 2 (`# not shown whole:`) where `Read` truncates at 2,000 characters, and "run `git diff` over the header's range first" omits `-- scripts/gate/bkit-text-ceiling.json` (dumping 10k–98k lines unscoped, or exiting 0 with 0 lines on bare `-- bkit-text-ceiling.json`) — done
- Group 4: Planned tests the build took over — this group
  - TASK 7: Take over `verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json` from TASK 6 — open

## The work

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Take over `verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json` from TASK 6
  - **DONE WHEN:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json` fails until the change that contradicts it exists: build-plan-gaps-remediate-holistic changed the recorded planned test from TASK 6 at blob 48b89aaa478661509b82be47961b8578cb40ef08

<!-- bkit:task 7 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| holistic integration step exempts a reason-carrying ceiling raise | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| verify's ceiling bullet says a lowered ceiling is no gap | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| verify reads the ceiling record from git when a partial diff leaves it out | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| holistic integration step applies the partial-diff and lowered-ceiling rules on its ceiling bullet | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| Take over verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json from TASK 6 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |

### Planned tests taken over from earlier tasks

- TASK 7 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json` — taken over from TASK 6; rewrite that test case so it fails until this task's code exists
