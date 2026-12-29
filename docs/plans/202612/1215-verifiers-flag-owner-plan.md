# Verifiers flag the owner's word-limit raise as unrecorded Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

The build verifier reports an owner's word-limit raise as an unrecorded owner action with `Fixable: false`, because it looks only for an owner `decision-answer` row or a `docs/decisions.jsonl` row. The only writer of the raise is `pnpm bkit:text:ceiling update --reason "…"`, which stores the owner's `reason` in `scripts/gate/bkit-text-ceiling.json`. On #885 this cost a holistic round and a restart.

**Related Issues:**

- #1215 — Verifiers flag the owner's word-limit raise as unrecorded (open) — https://github.com/cbartens/bkit/issues/1215
- #885 — Necessity and simplicity across design and review (closed) — https://github.com/cbartens/bkit/issues/885
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage (open) — https://github.com/cbartens/bkit/issues/260

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

When a build's wording goes over the word limit, the owner raises it himself with `pnpm bkit:text:ceiling update --reason "…"`. The build verifier then reads the changed `scripts/gate/bkit-text-ceiling.json` as the owner's record of that raise, and does not report it as a gap.

### Success Criteria

- The build verifier treats a raise in `scripts/gate/bkit-text-ceiling.json` that carries a `reason` as recorded by the owner, and never reports it as a gap.
- A ceiling raise with no `reason` change is still reported, because it does not look like the owner's command.

### Process Sketch

- **WHEN** the verifier finds the ceiling file raised with a `reason` → **THEN** it counts the raise as the owner's record, names the file in `Notes` and logs no gap.
- **IF** the ceiling went down (`lower`) → **THEN** it is not a gap; lowering needs no owner.
- **IF** the ceiling is raised with no `reason` change → **THEN** it is still reported as a gap.
- **IF** a task says the owner must raise the limit and the file is unchanged → **THEN** it is still a gap: the raise has not happened.

### Concrete Example

**Setup:** A build's wording grows past the prompts ceiling. The owner runs `pnpm bkit:text:ceiling update --reason "…"` in a terminal. `scripts/gate/bkit-text-ceiling.json` now holds a higher `ceiling` and a new `reason`.

**Steps:**

1. The holistic verify runs → the verifier sees the raise with a `reason` in the file and treats it as the owner's record.
2. The verifier writes its report → `Notes` names the file, and the gaps log holds no unrecorded-owner-action line for the raise.

**Outcome:** The verdict is no longer `FAIL` because of the raise, and the run does not restart.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The ceiling went down (`lower`) | Not a gap; lowering needs no owner |
| A task says the owner must raise the limit, and the file is unchanged | Still a gap: the raise has not happened |
| The ceiling is raised and the `reason` is unchanged | Still reported: it does not look like the owner's `update` command |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| n/a — agent-read wording only (`.agents/rules.md` `Test first`: rewording text only an agent reads is not a behaviour change); the existing text-ceiling test guards the word total | — | — | 1 |
| holistic integration step exempts a reason-carrying ceiling raise | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| verify's ceiling bullet says a lowered ceiling is no gap | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| verify reads the ceiling record from git when a partial diff leaves it out | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| holistic integration step applies the partial-diff and lowered-ceiling rules on its ceiling bullet | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| Take over verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json from TASK 6 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

None

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** a prompt line is enough, because the verifier is a judgement step → if wrong, the verifier still flags the raise. The alternative is for `bkit:text:ceiling update` to also write an owner row to the run's status file; it is not taken because the script has no run or status file to write to.
- **Assumption:** the verifier can see the raise as a change to `scripts/gate/bkit-text-ceiling.json` in the supplied diff and read its `reason` → if wrong, the line cannot be applied.
- **Q1 — Word budget for the new line:** the new line adds words to `.bkit/core/prompts/`, and `pnpm bkit:text:ceiling check` fails on any total above or below the committed ceiling. Only the owner may run `update`; agents may run `lower`.
  - A) Net-zero: tighten the same prompt's existing wording by at least as many words as the line adds, then run `pnpm bkit:text:ceiling lower` if the total ends below the ceiling. No raise is needed.
  - B) The owner runs `pnpm bkit:text:ceiling update --reason "…"` himself to raise the prompts ceiling by the line's size.
  - Recommended: A) — it needs no owner action and matches the rule "cut words instead"; cuts must not drop a rule.
  - Default if unanswered: the plan assumes A) and the build stops if the cut would remove a rule.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

1. **Smallest fix (taken):** one line in `.bkit/core/prompts/bkit-build-plan-verify.md`. It leaves out any engine change and any status-file row; it gives up a machine-checked rule, because the verifier stays a judgement step. The plan takes it. Decision order: smallest change that meets the issue's Success Criteria.
2. **Rejected:** have `bkit:text:ceiling update` write an owner row to the run's status file. The script has no run or status file to write to, and it runs outside any workflow.
3. **Rejected:** a shared clause in `.bkit/instructions.md`. No other prompt says the same, so there is nothing to share (searched `.bkit/core/prompts/*.md` and `.bkit/core/workflows/*.md` for `text-ceiling` and `text:ceiling`: no prompt names it).

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Changing who may raise the limit | Exempt: the owner still runs `update` himself; the issue does not ask for it | not planned |
| Writing an owner row to the run's status file from `update` | Exempt: the line meets the Success Criteria without it | not planned |
| Storing the confirmed ceiling beside the `reason`, so a hand raise after the owner's `update` is not waived (challenge round 1, former TASK 5) | Exempt: it needs an agent to hand-edit the ceiling file, which `.agents/rules.md` Project Rules § Threat model rates LOW; the owner re-graded it LOW on 2026-12-14 | `docs/deferrals.jsonl`, reason `low-severity` |

## Suggested Scope Expansion

None

## Security & Privacy

None — no new routes, DB writes, secrets, or user input.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no packages change.
- [ ] **Dependency Versions:** not applicable, no dependency changes.
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [ ] **User Context:** access to the files is confirmed; the word-budget question is Q1.
- [ ] **Project Context:** `docs/testing.md` § Text ceiling read.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` assessed in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None.

### Conditional

- [ ] **Architecture & UI:** not applicable, no topology or UI change.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | no — a prompt wording line adds no component | `docs/architecture.md` (opened, header only) | covered | None |
| technology | `docs/technology.md` | no — no framework, library or convention changes | `docs/technology.md` (opened, header only) | covered | None |
| security | `docs/security.md` | no — no route, secret, input or PII change | `docs/security.md` (opened, header only) | covered | None |
| testing | `docs/testing.md` | yes — the text-ceiling gate and the `Test first` exception | `docs/testing.md` § Text ceiling (line 726), `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` row (line 956) | covered | None: the doc already says `update` is owner-only and `lower` needs no reason |

## Data Schema Integration

None — no database is touched.

### Data Schema Usage

None

### Data Schema Changes

None

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Verifier treats a `reason`-carrying raise in the ceiling file as the owner's record | `.bkit/core/prompts/bkit-build-plan-verify.md` | `grep -rln 'text-ceiling\|text:ceiling' .bkit/core .bkit/instructions.md docs/*.md .agents/rules.md`; `grep -n -i 'owner\|decision-answer\|decision record' .bkit/core/prompts/bkit-build-plan-verify.md`; `grep -rn -i unrecorded` over `.bkit/core` and `.bkit/instructions.md` | `.bkit/core/prompts/bkit-build-plan-verify.md` — step 9 already says a gap a supplied decision record accepts is no gap, missing the ceiling file as a second owner record; no other prompt mentions the ceiling file, so no shared clause exists | EXTEND | Add one bullet beside the decision-record bullet in step 9 |

## Architecture & Component Changes

**Ledger rows:** None

### Prompt wording

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-verify.md`

- **Existence Check:** the file exists (159 lines; step 9 holds the decision-record bullet at line 103).
- Add one bullet under step 9, after the decision-record bullet. Its meaning: a raise in `scripts/gate/bkit-text-ceiling.json` that carries a changed `reason` is the owner's record of the raise (only `update` writes it, owner only), so it is no gap; name the file in `Notes`. A lowered ceiling is no gap. A raise with no `reason` change, or a task that needs a raise while the file is unchanged, is still a gap.
- Word budget per Q1: with the default A), cut at least as many words from this prompt as the bullet adds, without dropping a rule, then settle the record with `pnpm bkit:text:ceiling lower` if the total ends below its ceiling.

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** the file exists; it carries the prompt text, rewritten by `pnpm instructions:sync`.
- Re-synced from the prompt change by `pnpm instructions:sync`, never edited by hand.

### Cron Jobs & Scheduled Tasks

None

## Supersession Inventory

None

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/testing.md` | None: § Text ceiling already describes `update` as owner-only and `lower` as reasonless |
| `docs/knowledge.jsonl` | None |
| `docs/decisions.jsonl` | None |

## Rollback Strategy

Code-only — `git revert` sufficient.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Verifier reads the ceiling file as the owner's record

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Tell the verifier the ceiling file is the owner's record
  - **READ:** `scripts/gate/bkit-text-ceiling.mjs`: `update` is owner-only and writes the per-tier `reason`; `lower` rewrites without a reason
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-verify.md`: one bullet in step 9 saying a raise in `scripts/gate/bkit-text-ceiling.json` that carries a changed `reason` is the owner's record of the raise, never an unrecorded owner action; a lowered ceiling, and a raise with no `reason` change or a still-unraised file that a task needs, keep their gap status; words cut elsewhere in the prompt per Q1
  - **UPDATE:** `.bkit/instructions.md`: the prompt text re-synced by `pnpm instructions:sync`
  - **DONE WHEN:** the bullet is in `.bkit/core/prompts/bkit-build-plan-verify.md` and names `scripts/gate/bkit-text-ceiling.json`, `reason`, the lowered case and the unchanged-file case; `pnpm instructions:sync` leaves `.bkit/instructions.md` matching; `pnpm bkit:text:ceiling check` passes with no `update` run by an agent; the installed copies are re-rendered and `bkit check` reports no drift
  - **TEST FIRST:** n/a — agent-read wording only (`.agents/rules.md` `Test first`: rewording text only an agent reads is not a behaviour change)

<!-- bkit:task 1 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 2 start -->

- [x] **TASK 2:** A holistic verifier logs the owner's reason-carrying raise as `INTEGRATION: ... — Fixable: false` under step 7, which has no ceiling exemption, so the #885 FAIL and restart happen again
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-verify.md:86` · **Round:** 1
  - **DONE WHEN:** step 7 of `.bkit/core/prompts/bkit-build-plan-verify.md` (the `INTEGRATION` gap rules, whose only exemption today is the decision-record bullet at line 86) carries the same ceiling-record exemption as the step 9 bullet at line 105, so a raise that changes a tier's `reason` is never logged as an integration gap. It is worded "no gap", not "not a gap", because the existing test `group-mode verify logs no gap for a test the group gate runs` forbids `not a gap` in the 1500 characters after step 7 starts. The host copies and `.bkit/instructions.md` are re-synced.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `holistic integration step exempts a reason-carrying ceiling raise` fails on the step 7 slice (from ``7. **If** `Mode` = `Holistic` `` to `8. **If** a test-first audit report`) holding no `bkit-text-ceiling.json`. #885 took exactly this path twice: `docs/plans/202612/logs/885-necessity-simplicity-across/build-plan-verify-holistic-1-4.md:58` and `build-plan-verify-holistic-2-1.md:56` log the raise as an `INTEGRATION:` line with `Fixable: false`, not as a step 9 task gap.

<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->

- [x] **TASK 3:** A build that cuts prompt words and runs the agent-allowed `lower` gets a false gap, because the bullet lists "a lowered ceiling" among the cases that "keep their gap status"
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-verify.md:105` · **Round:** 1
  - **DONE WHEN:** the bullet says plainly that a lowered ceiling is no gap, because lowering needs no owner (`docs/testing.md:726`). It says this in a sentence of its own, apart from the two cases that stay gaps (a raise with no `reason` change, and a task needing a raise while the file is unchanged). The host copies and `.bkit/instructions.md` are re-synced.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `verify's ceiling bullet says a lowered ceiling is no gap` fails on the bullet's last sentence, which puts "A lowered ceiling" under the same "keep their gap status" predicate as the two gap cases and nowhere says a lowered ceiling is no gap. The plan's Process Sketch and Edge Cases say a lowered ceiling is not a gap. `lower` is the routine path for every word-neutral build (`docs/knowledge.jsonl` key `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`), and this run's own verifier read the bullet as "no gap" with this plan's Edge Cases table in hand, which a later build's verifier will not have.

<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->

- [x] **TASK 4:** In a build whose diff passes 10000 lines, `context diff` shows only the 20 largest files, so the verifier never sees the ceiling record's `reason` and falls back to logging the owner's raise
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-verify.md:105` · **Round:** 1
  - **DONE WHEN:** the bullet tells the verifier to read the record's change with `git diff` over the range that the partial-diff header names, whenever the record is on the header's `not shown whole` list, before it judges the `reason`. The host copies and `.bkit/instructions.md` are re-synced.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `verify reads the ceiling record from git when a partial diff leaves it out` fails because the bullet names no way to the record's change outside the supplied diff. The plan's second assumption says the line cannot be applied if the verifier cannot see the change in the diff. `bkit-text-ceiling.json` is on the `not shown whole` list of 3 of the 8 partial group diffs on record (`docs/plans/202611/logs/1019-git-rules-shell/build-diff-3-2.md`, `build-diff-3-3.md`, `docs/plans/202611/logs/1103-shell-cancellation-test/build-diff-1-1.md`). The cut is `DIFF_GUARD.topFiles` at `.bkit/core/engine/commands/workflow/context.ts:965`, and a holistic diff covers the whole branch, so it crosses the guard more often than a group diff.

<!-- bkit:task 4 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 2 findings

<!-- bkit:task 5 start -->

- [x] **TASK 5:** On a branch diff over 10,000 lines, holistic verify's Step 7 never reads the omitted ceiling record from git and has no lowered-ceiling exemption, so it still logs the owner's raise (or a lowered ceiling) as `INTEGRATION: ... — Fixable: false` before reaching Step 9
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-verify.md:87` · **Round:** 2
  - **DONE WHEN:** Step 7's ceiling bullet at `.bkit/core/prompts/bkit-build-plan-verify.md:87` either carries or explicitly points to Step 9's ceiling rule (partial-diff `git diff` lookup and lowered ceiling = `no gap`), keeping `bkit-text-ceiling.json`, `` `reason` `` and `no gap` (never `not a gap`, which `.bkit/core/engine/audits/workflows/workflow-shape.test.ts:1524` forbids in the 1500-char slice from Step 7). The existing Step 7 test at `workflow-shape.test.ts:3717-3727` asserts `no gap` on Step 7's ceiling bullet line itself rather than the whole Step 7 slice (where line 86's decision-record bullet already satisfies `/no gap/`). All five host mirrors and `.bkit/instructions.md` are re-synced, and `pnpm bkit:text:ceiling check` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `holistic integration step applies the partial-diff and lowered-ceiling rules on its ceiling bullet` fails on `.bkit/core/prompts/bkit-build-plan-verify.md:87` because Step 7's `bkit-text-ceiling.json` bullet says only "A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`." — it has neither a reference to Step 9's ceiling rule nor any partial-diff (`partial diff coverage` / `not shown whole` / `git diff`) or `lowered` clause. Holistic diffs (`tmp/bkit-diff-{FID}.md`, `.bkit/workflows.md:271`) cover the whole branch and cross `DIFF_GUARD.fullLines` (10,000 lines, `.bkit/core/engine/commands/workflow/context.ts:864`) more often than group diffs, Protocol line 25 runs steps sequentially, and Step 4 (`:68`) sets `Verdict` = `FAIL` immediately upon any `Fixable: false` gap.

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [x] **TASK 6:** On every real partial diff touching the ceiling file, Step 9's partial-diff lookup fails silently because `scripts/gate/bkit-text-ceiling.json` sits past character 13,000 of line 2 (`# not shown whole:`) where `Read` truncates at 2,000 characters, and "run `git diff` over the header's range first" omits `-- scripts/gate/bkit-text-ceiling.json` (dumping 10k–98k lines unscoped, or exiting 0 with 0 lines on bare `-- bkit-text-ceiling.json`)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-verify.md:106` · **Round:** 2
  - **DONE WHEN:** Step 9's ceiling bullet at `.bkit/core/prompts/bkit-build-plan-verify.md:106` triggers its `git diff` lookup whenever the supplied diff carries the `partial diff coverage` header (line 1, ~250 chars, never truncated) rather than relying on spotting the file at the end of line 2 (`# not shown whole:`), and explicitly scopes `git diff` with `-- scripts/gate/bkit-text-ceiling.json` over the header's `<range>` (never naming `origin/dev`, per `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts:577`; compare `.bkit/core/prompts/bkit-build-challenge-2.md:66`). If `not shown whole` or standalone `` `git diff` `` is replaced, the tests step takes over the Task 4 test at `workflow-shape.test.ts:3740-3744`. All five host mirrors and `.bkit/instructions.md` are re-synced, and `pnpm bkit:text:ceiling check` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json` fails on `.bkit/core/prompts/bkit-build-plan-verify.md:106` because Step 9's ceiling bullet names neither `partial diff coverage` nor `scripts/gate/bkit-text-ceiling.json` (nor `-- scripts/gate/bkit-text-ceiling.json`). In all 3 partial diffs on record that touch the ceiling record (`docs/plans/202611/logs/1019-git-rules-shell/build-diff-3-2.md` and `build-diff-3-3.md`: line 2 is 27,865 bytes, record at offset 27,455; `docs/plans/202611/logs/1103-shell-cancellation-test/build-diff-1-1.md`: line 2 is 13,150 bytes, record at offset 13,128), `writeDiffArtifact` (`.bkit/core/engine/commands/workflow/context.ts:1000,1005`) joins sorted paths onto one line, placing `scripts/gate/bkit-text-ceiling.json` past the 2,000-byte line cap (`context.ts:12,191` and Claude `Read`), while line 1 (`# partial diff coverage: <range> ...`) is 249 bytes. Running `git diff <range> -- bkit-text-ceiling.json` using the bare filename in line 106 exits 0 with 0 lines, whereas `-- scripts/gate/bkit-text-ceiling.json` returns the record's diff; unscoped `git diff <range>` dumps 10,000–98,000+ lines.

<!-- bkit:task 6 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Planned tests the build took over

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Take over `verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json` from TASK 6
  - **DONE WHEN:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json` fails until the change that contradicts it exists: build-plan-gaps-remediate-holistic changed the recorded planned test from TASK 6 at blob 48b89aaa478661509b82be47961b8578cb40ef08

<!-- bkit:task 7 end -->

<!-- bkit:group 4 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** the one row is `n/a`, with the reason in TASK 1.
- [ ] **Sweep existing tests:** `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` passes with the prompt at the committed ceiling.
- [ ] **Sweep new tests:** none planned.
- [ ] **Verify observability:** not applicable.
- [ ] **Update documentation:** no doc changes.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** the deepest declared `bkit:gate:*` script and `bkit check` pass.
- [ ] **Test Synchronization:** none.
- [ ] **Build Configuration:** not applicable.
- [ ] **Text ceiling (`.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`):** the repo's own folders sit at the committed ceilings.
- [ ] **Apply local migrations:** not applicable.
- [ ] **Run all tests:** the local suites pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** on the next build that exceeds the word limit, check that the verify report's `Notes` names `scripts/gate/bkit-text-ceiling.json` and its gaps log has no unrecorded-owner-action line for the raise.
