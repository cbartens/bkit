# Brief: group 3 — Challenge round 2 findings (tests)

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
- Group 3: Challenge round 2 findings — this group
  - TASK 5: On a branch diff over 10,000 lines, holistic verify's Step 7 never reads the omitted ceiling record from git and has no lowered-ceiling exemption, so it still logs the owner's raise (or a lowered ceiling) as `INTEGRATION: ... — Fixable: false` before reaching Step 9 — open
  - TASK 6: On every real partial diff touching the ceiling file, Step 9's partial-diff lookup fails silently because `scripts/gate/bkit-text-ceiling.json` sits past character 13,000 of line 2 (`# not shown whole:`) where `Read` truncates at 2,000 characters, and "run `git diff` over the header's range first" omits `-- scripts/gate/bkit-text-ceiling.json` (dumping 10k–98k lines unscoped, or exiting 0 with 0 lines on bare `-- bkit-text-ceiling.json`) — open

## The work

<!-- bkit:task 5 start -->
- [ ] **TASK 5:** On a branch diff over 10,000 lines, holistic verify's Step 7 never reads the omitted ceiling record from git and has no lowered-ceiling exemption, so it still logs the owner's raise (or a lowered ceiling) as `INTEGRATION: ... — Fixable: false` before reaching Step 9
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-verify.md:87` · **Round:** 2
  - **DONE WHEN:** Step 7's ceiling bullet at `.bkit/core/prompts/bkit-build-plan-verify.md:87` either carries or explicitly points to Step 9's ceiling rule (partial-diff `git diff` lookup and lowered ceiling = `no gap`), keeping `bkit-text-ceiling.json`, `` `reason` `` and `no gap` (never `not a gap`, which `.bkit/core/engine/audits/workflows/workflow-shape.test.ts:1524` forbids in the 1500-char slice from Step 7). The existing Step 7 test at `workflow-shape.test.ts:3717-3727` asserts `no gap` on Step 7's ceiling bullet line itself rather than the whole Step 7 slice (where line 86's decision-record bullet already satisfies `/no gap/`). All five host mirrors and `.bkit/instructions.md` are re-synced, and `pnpm bkit:text:ceiling check` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `holistic integration step applies the partial-diff and lowered-ceiling rules on its ceiling bullet` fails on `.bkit/core/prompts/bkit-build-plan-verify.md:87` because Step 7's `bkit-text-ceiling.json` bullet says only "A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`." — it has neither a reference to Step 9's ceiling rule nor any partial-diff (`partial diff coverage` / `not shown whole` / `git diff`) or `lowered` clause. Holistic diffs (`tmp/bkit-diff-{FID}.md`, `.bkit/workflows.md:271`) cover the whole branch and cross `DIFF_GUARD.fullLines` (10,000 lines, `.bkit/core/engine/commands/workflow/context.ts:864`) more often than group diffs, Protocol line 25 runs steps sequentially, and Step 4 (`:68`) sets `Verdict` = `FAIL` immediately upon any `Fixable: false` gap.
<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->
- [ ] **TASK 6:** On every real partial diff touching the ceiling file, Step 9's partial-diff lookup fails silently because `scripts/gate/bkit-text-ceiling.json` sits past character 13,000 of line 2 (`# not shown whole:`) where `Read` truncates at 2,000 characters, and "run `git diff` over the header's range first" omits `-- scripts/gate/bkit-text-ceiling.json` (dumping 10k–98k lines unscoped, or exiting 0 with 0 lines on bare `-- bkit-text-ceiling.json`)
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-verify.md:106` · **Round:** 2
  - **DONE WHEN:** Step 9's ceiling bullet at `.bkit/core/prompts/bkit-build-plan-verify.md:106` triggers its `git diff` lookup whenever the supplied diff carries the `partial diff coverage` header (line 1, ~250 chars, never truncated) rather than relying on spotting the file at the end of line 2 (`# not shown whole:`), and explicitly scopes `git diff` with `-- scripts/gate/bkit-text-ceiling.json` over the header's `<range>` (never naming `origin/dev`, per `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts:577`; compare `.bkit/core/prompts/bkit-build-challenge-2.md:66`). If `not shown whole` or standalone `` `git diff` `` is replaced, the tests step takes over the Task 4 test at `workflow-shape.test.ts:3740-3744`. All five host mirrors and `.bkit/instructions.md` are re-synced, and `pnpm bkit:text:ceiling check` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json` fails on `.bkit/core/prompts/bkit-build-plan-verify.md:106` because Step 9's ceiling bullet names neither `partial diff coverage` nor `scripts/gate/bkit-text-ceiling.json` (nor `-- scripts/gate/bkit-text-ceiling.json`). In all 3 partial diffs on record that touch the ceiling record (`docs/plans/202611/logs/1019-git-rules-shell/build-diff-3-2.md` and `build-diff-3-3.md`: line 2 is 27,865 bytes, record at offset 27,455; `docs/plans/202611/logs/1103-shell-cancellation-test/build-diff-1-1.md`: line 2 is 13,150 bytes, record at offset 13,128), `writeDiffArtifact` (`.bkit/core/engine/commands/workflow/context.ts:1000,1005`) joins sorted paths onto one line, placing `scripts/gate/bkit-text-ceiling.json` past the 2,000-byte line cap (`context.ts:12,191` and Claude `Read`), while line 1 (`# partial diff coverage: <range> ...`) is 249 bytes. Running `git diff <range> -- bkit-text-ceiling.json` using the bare filename in line 106 exits 0 with 0 lines, whereas `-- scripts/gate/bkit-text-ceiling.json` returns the record's diff; unscoped `git diff <range>` dumps 10,000–98,000+ lines.
<!-- bkit:task 6 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| holistic integration step exempts a reason-carrying ceiling raise | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| verify's ceiling bullet says a lowered ceiling is no gap | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| verify reads the ceiling record from git when a partial diff leaves it out | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| holistic integration step applies the partial-diff and lowered-ceiling rules on its ceiling bullet | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
