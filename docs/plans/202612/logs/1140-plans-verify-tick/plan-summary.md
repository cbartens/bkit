Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 5 deferral(s) from this run remain open

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1140-plans-verify-tick/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1140-plans-verify-tick/plan-v1-draft.md`, `docs/plans/202612/logs/1140-plans-verify-tick/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1140-plans-verify-tick/related-deferrals.md`, `docs/plans/202612/logs/1140-plans-verify-tick/related-failures.md`, `docs/plans/202612/logs/1140-plans-verify-tick/plan-related-issues.md` |
| plan-review | CONCERNS | 14 | 1 | `docs/plans/202612/logs/1140-plans-verify-tick/plan-review-1.md`, `docs/plans/202612/logs/1140-plans-verify-tick/plan-review-2.md`, `docs/plans/202612/logs/1140-plans-verify-tick/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1140-plans-verify-tick/plan-v2-reviewed.md`, `docs/plans/202612/logs/1140-plans-verify-tick/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1140-plans-verify-tick/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1140-plans-verify-tick/plan-v1-draft.md`, `docs/plans/202612/logs/1140-plans-verify-tick/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1140-plans-verify-tick/related-deferrals.md`, `docs/plans/202612/logs/1140-plans-verify-tick/related-failures.md`, `docs/plans/202612/logs/1140-plans-verify-tick/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1140-plans-verify-tick/plan-review-1.md`, `docs/plans/202612/logs/1140-plans-verify-tick/plan-review-2.md`, `docs/plans/202612/logs/1140-plans-verify-tick/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1140-plans-verify-tick/plan-v2-reviewed.md`, `docs/plans/202612/logs/1140-plans-verify-tick/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

Every generated plan carries `Pre-Flight / Dependencies` (13 boxes) and `🔒 Gate 1–4` checklists (29 boxes), plus the `Mandatory Tasks (Testing & Documentation)` checklist, copied from `docs/templates/bkit-plan.md`. Today no agent, workflow step, or `bkit` command ever verifies or ticks them — in Wave 9 of [#1113 — Rules: fix the wording and re-cut which prompts carry each rule](https://github.com/cbartens/bkit/issues/1113), `Gate 1 — Verified` was unticked in 39 of 40 plans and `Gate 2 — Verified` was ticked in 0.

On 2026-12-01 (Question 16c of #1113), the owner decided to keep these plan checkboxes and make agents or the engine verify and tick them automatically at the right workflow stages (rather than deleting the boxes).

### Success Criteria

- Pre-Flight items (Core + applicable Conditional) and `🔒 Gate 1: Prerequisites Check` are verified and ticked automatically when their checks pass during `/bkit-plan` / before build start (leaving human-owned `👤 ⚠️` boxes strictly human-ticked).
- `🔒 Gate 2: Code Implementation Check` boxes are verified and ticked automatically by the engine / build verify step once all runbook groups pass verification and challenge.
- `Mandatory Tasks (Testing & Documentation)` and `🔒 Gate 3: Testing & Documentation Check` boxes are verified and ticked automatically once holistic verify and doc updates pass.
- `Verification Plan → Automated Tests` and `🔒 Gate 4: Automated Verification Check` boxes are verified and ticked automatically once `/bkit-build` Step 12 automated verification passes.
- Each ticking command fails closed (does not tick a box without evidence that its condition holds) and is covered by unit and integration tests.

### Process Sketch

- **WHEN** `/bkit-plan` finishes draft generation, review application, or plan promotion **→ THEN** verified Core Pre-Flight boxes, applicable Conditional Pre-Flight boxes, and non-human `🔒 Gate 1` boxes tick `[x]`, non-applicable Conditional Pre-Flight items are skipped without blocking Gate 1, and human-owned `👤 ⚠️` boxes plus `Gate 1 — Verified` remain `[ ]`.
- **WHEN** the owner ticks all three `👤 ✅ Human Confirmation` checkboxes and `/bkit-build` finishes `build-plan-convert` before group execution **→ THEN** the three Gate 1 human-confirmation mirror boxes and `Gate 1 — Verified` tick `[x]` while the human-owned boxes themselves are never modified by the engine.
- **WHEN** `/bkit-build` passes holistic verification and `build-holistic-gate` with all runbook tasks ticked, documentation updates landed, and `.agents/docs.md` accurate **→ THEN** `Mandatory Tasks (Testing & Documentation)` and `🔒 Gate 3: Testing & Documentation Check` tick `[x]`.
- **WHEN** all runbook groups pass verification and `Build Challenge` completes with no open tasks, proven reds (or human-committed `TEST EXCEPTION` fields), unchanged planned tests, landed extensions, and no weakened gates **→ THEN** `🔒 Gate 2: Code Implementation Check` ticks `[x]`.
- **WHEN** a challenge round, takeover, or remediation reopens tasks or re-enters build verification **→ THEN** `🔒 Gate 2`, `Mandatory Tasks`, `🔒 Gate 3`, `Automated Tests`, and `🔒 Gate 4` reset or remain `[ ]` until the new round passes verification.
- **WHEN** `/bkit-build` Step 12 (`build-run-tests`) passes automated verification (and on any subsequent idempotent re-run of `bkit plans tick`) **→ THEN** `Verification Plan → Automated Tests` and `🔒 Gate 4: Automated Verification Check` tick `[x]` with exit `0`, leaving already-ticked boxes unchanged and `Manual Verification` boxes untouched.

### Concrete Example

**Setup:** A repository using bkit has an open feature `42-widget-cache` whose plan `docs/plans/202612/logs/42-widget-cache/plan-v1-draft.md` has 1 task group, complete `Reuse Inventory` and `Documentation Consultation` tables (with `docs/data-schema.md` and `docs/design.md` marked not applicable), justified `Security & Privacy: None`, and all three `👤 ✅ Human Confirmation` boxes unticked.

**Steps:**

1. `/bkit-plan` runs `steps finish --step=plan-generate` and later `workflows promote --workflow=plan` → Engine verifies and ticks all 7 Core Pre-Flight boxes, the applicable `Architecture & UI` Conditional box, and Gate 1's `Security & Privacy checked`, `Reuse Inventory complete`, and `Reuse reasons` boxes in `docs/plans/202612/42-widget-cache-plan.md`, skips non-applicable Conditional boxes, and leaves the three `👤 ✅ Human Confirmation` boxes, their three Gate 1 mirror boxes, and `Gate 1 — Verified` as `[ ]`.
2. Owner reviews the plan and ticks `[x]` on the three `👤 ✅ Human Confirmation` boxes, then starts `/bkit-build #42` → During Step 4 (`build-plan-convert`), the engine verifies the human ticks and marks Gate 1's three confirmation mirror boxes and `Gate 1 — Verified` as `[x]`.
3. `/bkit-build` executes Group 1, passes `build-plan-verify`, `build-plan-verify-holistic`, and `build-holistic-gate` → Engine ticks all 5 `Mandatory Tasks (Testing & Documentation)` boxes and all 3 `🔒 Gate 3` boxes `[x]`.
4. Step 11 (`Build Challenge`, default `maxAttempts = 2`) runs Round 1 `bkit challenge merge`: Round 1 appends a `MEDIUM` fix task in Group 2 → Engine resets `Mandatory Tasks` and `🔒 Gate 3` to `[ ]` while keeping `Gate 2` and `Gate 4` `[ ]`; Group 2 then passes `build-plan-verify`, `build-plan-verify-holistic`, and `build-holistic-gate` → Engine re-ticks `Mandatory Tasks` and `🔒 Gate 3` `[x]` while keeping `🔒 Gate 2` `[ ]` because Challenge Round 2 has not yet run; Round 2 then finishes `bkit challenge merge` with `route: "none"` → Engine ticks all 7 `🔒 Gate 2` boxes `[x]`.
5. Step 12 (`build-run-tests`) passes the local gate suite, and the operator later runs `bkit plans tick --plan=docs/plans/202612/42-widget-cache-plan.md --file=docs/plans/202612/logs/42-widget-cache/status.jsonl` → Step 12 ticks every `Verification Plan → Automated Tests` box and `Gate 4 — Verified` `[x]` while leaving `Manual Verification` boxes `[ ]`; the second `bkit plans tick` run leaves the file byte-identical and exits `0`.

**Outcome:** `docs/plans/202612/42-widget-cache-plan.md` has every applicable Pre-Flight, Gate 1, Gate 2, Mandatory Tasks, Gate 3, Automated Tests, and Gate 4 box verified and ticked `[x]`, human-owned `👤 ⚠️` boxes untouched by the engine, non-applicable Conditional boxes skipped cleanly, and `Manual Verification` boxes still `[ ]`.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A human sign-off box (`👤 ⚠️`) is still unticked | Engine never ticks human-owned boxes; `Gate 1 — Verified` stays unticked until human confirmation is present. |
| A Conditional Pre-Flight item does not apply | Marked or skipped cleanly per trigger without blocking `Gate 1 — Verified`. |
| A plan re-enters build verify after a challenge round | Gate 2 / Gate 3 / Gate 4 boxes stay unticked (or reset) until the new round passes verification. |
| Re-running the ticking command on an already-ticked plan | Idempotent: leaves already-ticked boxes unchanged and exits 0. |
| An applicable Conditional Pre-Flight item or Core item lacks evidence or holds `PENDING` | Fails closed: the unsatisfied item and `Gate 1 — Verified` remain `[ ]` (and reset to `[ ]` if stale-ticked). |
| `Prerequisite Plans` names another repo plan whose tasks are not all `[x]`, or holds a non-`None` reference with zero `docs/plans/.../*-plan.md` paths | Fails closed: `Prerequisite Plans` and `Gate 1 — Verified` stay `[ ]` until at least one `docs/plans/.../*-plan.md` path is matched and every named prerequisite plan exists with all tasks `[x]`. |
| Challenge Round 1 appends fix tasks under `maxAttempts > 1` and those tasks pass holistic verification before Round 2 runs | `Mandatory Tasks` and `Gate 3 — Verified` tick `[x]` on the holistic gate pass, while `Gate 2 — Verified` stays `[ ]` fail-closed until Round 2 finishes with `route: "none"` or `challengeDone` holds after final holistic verification. |
| A human un-ticks a `👤 ✅ Human Confirmation` box after `Gate 1 — Verified` was previously ticked | Re-running Stage 1 unticks the corresponding Gate 1 mirror box and `Gate 1 — Verified` while leaving the human box untouched. |
| A planned test has no proven red at challenge close and only receives a human-committed `TEST EXCEPTION` at Step 15 (`Summary`) | `Unproven tests` and `Gate 2 — Verified` stay `[ ]` at Step 11, then tick `[x]` at `build-summary` once the owner-committed `TEST EXCEPTION` clears every unproven test (a headless assumed accept without `TEST EXCEPTION` leaves both `[ ]`). |
| `.agents/docs.md` contains managed glob/placeholder entries (`docs/plans/{YYYYMM}/*.md`, `docs/templates/bkit-audit-*.md`) or gitignored local files | `Docs index accurate` checks concrete first-column `Doc` entries via `readProjectIndex` and skips globs, `{...}` placeholders, `Scope`-column prose references, gitignored files, and ungenerated optional reports (`docs/roadmap.md`, `.bkit/stats.md`). |
| Degenerate or standalone plans (`0` `EXTEND` rows in `Reuse Inventory`, `Documentation Updates: None` or pre-branch ledger rows, checklist-free plan stubs, or `bkit plans tick` outside a feature branch with no base ref) | `0` `EXTEND` rows and `Documentation Updates: None` (or ledger keys present in `docs/*.jsonl` via `readPlanRows`) pass once prerequisites hold; checklist-free plans stay byte-identical; missing git base refs fail closed on diff-dependent Gate 2 checks without crashing. |
| Checkboxes appear inside fenced code blocks or under `### Manual Verification` | Parser ignores fenced code spans/blocks and never ticks or resets `Manual Verification` checkboxes. |
| `bkit plans tick` is called with a missing `--plan` file or unknown `--stage` value | Exits `2` (`EXIT.USAGE`) with a diagnostic and writes nothing. |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** Automatic ticking runs inside the existing engine workflow commands (`steps finish`, `workflows promote`, `challenge merge`, and takeover allocation) alongside a standalone `bkit plans tick` command, rather than adding new shell sub-steps to `.bkit/core/workflows/bkit-plan.md` and `.bkit/core/workflows/bkit-build.md` → if the owner prefers explicit workflow markdown sub-steps, those workflow files would require word-neutral edits against `scripts/gate/bkit-text-ceiling.json` (`0` spare words) and matching `.bkit/instructions.md` updates.
- **Assumption:** Generated plans retain the bold item labels from `docs/templates/bkit-plan.md` for `Pre-Flight / Dependencies`, `🔒 Gate 1–4`, and `Mandatory Tasks (Testing & Documentation)`, while `Verification Plan → Automated Tests` permits arbitrary bold item labels per plan → if a hand-edited plan renames a fixed Pre-Flight or Gate label, the unrecognized box fails closed and leaves its summary `Gate N — Verified` box unticked.
- **Assumption:** Routine devDependency minor/major lag reported by `pnpm bkit:deps:outdated` (`@vitest/coverage-v8`, `vitest`, `oxlint`, `oxlint-tsgolint`, `prettier`, `lint-staged`, `@types/node`, `vite`) does not block TypeScript compilation or Vitest runs on Node `v24.16.0` and `pnpm` `10.34.9` → if any pinned tool fails in this worktree, dependency updates stay separate under Renovate rather than entering this change.
- **Q1 — Non-applicable Conditional Pre-Flight checkboxes:** When one of the six Conditional Pre-Flight items does not apply to a plan (for example, a project with no database or notifications), how should the automatic ticker treat that checkbox line in the plan file? → Owner resolves by picking an option or accepting the default.
  - A) Keep the checkbox unticked and leave the line text unchanged — preserves every prose byte of the plan, keeps ticked boxes strictly reserved for checks that actually ran, reports skipped items in command output, and still lets Gate 1 pass once applicable items and human confirmations are checked (though a human skimming checkboxes sees an empty box on non-applicable lines unless the plan author wrote "Not applicable" in the text).
  - B) Keep the checkbox unticked and append a short "(not applicable)" note to the end of the line (removing it if a later edit makes the item applicable) — makes skipped Conditional items visually obvious in the Markdown file, at the cost of mutating prose text beyond the checkbox brackets.
  - Recommended: A) Keep the checkbox unticked and leave the line text unchanged — bkit's checkbox rule defines a ticked box as verified work, Gate 1 already states that only applicable Conditional items are required, and byte-preserving checkbox rewrites match how task ticking (`bkit tasks tick` in `.bkit/core/engine/commands/workflow/tasks.ts`) works.
  - Default if unanswered: the plan assumes A

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1140
```

Or, to address the reasons first: `/bkit-plan #1140`
