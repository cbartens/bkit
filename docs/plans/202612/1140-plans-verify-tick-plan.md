<!-- bkit:anchor
baseSha: 615aa9131537cdd520c5e0f753777cf1ad496f9a
baseRef: origin/dev
bkitVersion: 6.2.0
bkitLatest: 6.2.0
-->

Verdict: PASS
<!-- verdict:end -->

# Plan Gate and Pre-Flight Auto-Ticking Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

Plans generated from `docs/templates/bkit-plan.md` include deterministic prerequisites, implementation gates, testing and documentation checklists, and automated verification checklists alongside the runbook task blocks (`<!-- bkit:task N start -->`). While `bkit tasks tick` marks runbook tasks `[x]` as `/bkit-build` verifies each group, nothing in the engine or workflows verifies or updates the surrounding `Pre-Flight / Dependencies`, `🔒 Gate 1–4`, `Mandatory Tasks (Testing & Documentation)`, or `Verification Plan → Automated Tests` checkboxes. As a result, shipped plans leave completed gates unchecked, cannot distinguish verified prerequisites from unverified ones, and provide no machine-enforced reset when a build challenge or remediation round reopens implementation work.

Per owner decision `1113-keep-plan-gate-boxes-drop-check-gates-first-from-plan-tasks` in `docs/decisions.jsonl`, bkit keeps these plan checkboxes and wires deterministic, fail-closed engine verification and ticking into `/bkit-plan` and `/bkit-build` (plus a standalone `bkit plans tick` CLI verb) without touching `.bkit/core/workflows/*.md` or `.bkit/core/prompts/*.md` word ceilings, without ever auto-ticking human-owned `👤 ⚠️` confirmation boxes, and without touching `Manual Verification` or read-only workflow-prompt `### 🔒 Gate N` checklists.

**Related Issues:**

- #1140 — Plans: verify and tick Pre-Flight and Gate 1-4 boxes automatically (OPEN) — https://github.com/cbartens/bkit/issues/1140
- #1113 — Rules: fix the wording and re-cut which prompts carry each rule (CLOSED) — https://github.com/cbartens/bkit/issues/1113
- #1082 — Area: Workflow reviews, gates and checks (OPEN) — https://github.com/cbartens/bkit/issues/1082
- #1012 — Project goals audit (OPEN) — https://github.com/cbartens/bkit/issues/1012
- #909 — Build ignores the plan's unticked human-confirmation boxes (CLOSED, landed in `963ad9417`) — https://github.com/cbartens/bkit/issues/909

---

## 👤 ⚠️ Acceptance Scenario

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
- **WHEN** the owner accepts the plan at `/bkit-build`'s plan-review pause and the build records that answer before group execution **→ THEN** the three Gate 1 human-confirmation boxes and `Gate 1 — Verified` tick `[x]` while the human-owned boxes themselves are never modified by the engine. Only the recorded owner answer (an owner `decision-answer` row) counts as confirmation; a ticked `👤 ✅ Human Confirmation` box alone does not.
- **WHEN** `/bkit-build` passes holistic verification and `build-holistic-gate` with all runbook tasks ticked and matching proof for each required test, observability check, landed documentation update, and accurate `.agents/docs.md` entry **→ THEN** `Mandatory Tasks (Testing & Documentation)` and `🔒 Gate 3: Testing & Documentation Check` tick `[x]`.
- **WHEN** all runbook groups pass verification and `Build Challenge` completes with no open tasks and revision-bound proof of proven reds (or human-committed `TEST EXCEPTION` fields), unchanged planned tests, landed extensions, and no weakened gates **→ THEN** `🔒 Gate 2: Code Implementation Check` ticks `[x]`.
- **WHEN** a challenge round, takeover, or remediation reopens tasks or re-enters build verification **→ THEN** `🔒 Gate 2`, `Mandatory Tasks`, `🔒 Gate 3`, `Automated Tests`, and `🔒 Gate 4` reset or remain `[ ]` until the new round passes verification.
- **WHEN** `/bkit-build` Step 12 (`build-run-tests`) passes and matching successful results prove every `Verification Plan → Automated Tests` item at the relevant revision (and on any subsequent idempotent re-run of `bkit plans tick`) **→ THEN** those items and `🔒 Gate 4: Automated Verification Check` tick `[x]` with exit `0`, leaving proven ticks unchanged and `Manual Verification` boxes untouched; an omitted custom check stays `[ ]` and prevents Gate 4.

### Concrete Example

**Setup:** A repository using bkit has an open feature `42-widget-cache` whose plan `docs/plans/202612/logs/42-widget-cache/plan-v1-draft.md` has 1 task group, complete `Reuse Inventory` and `Documentation Consultation` tables (with `docs/data-schema.md` and `docs/design.md` marked not applicable), successful revision-matched package synchronization and dependency/toolchain version checks, direct checks or recorded verification results proving each other applicable prerequisite, justified `Security & Privacy: None`, all three `👤 ✅ Human Confirmation` boxes unticked, and no recorded owner plan review.

**Steps:**

1. `/bkit-plan` runs `steps finish --step=plan-generate` and later `workflows promote --workflow=plan` → Engine verifies and ticks all 7 Core Pre-Flight boxes, the applicable `Architecture & UI` Conditional box, and Gate 1's `Security & Privacy checked`, `Reuse Inventory complete`, and `Reuse reasons` boxes in `docs/plans/202612/42-widget-cache-plan.md`, skips non-applicable Conditional boxes, and leaves the three `👤 ✅ Human Confirmation` boxes, the three Gate 1 confirmation boxes, and `Gate 1 — Verified` as `[ ]`.
2. Owner starts `/bkit-build #42`, reviews the plan and answers `Accept` at the plan-review pause of Step 4 → When the build finishes that pause (`steps finish --step=build-decision`), the engine finds the recorded owner answer and marks Gate 1's three confirmation boxes and `Gate 1 — Verified` as `[x]`, before Group 1 starts. The three `👤 ✅ Human Confirmation` boxes keep whatever state the owner left them in.
3. `/bkit-build` executes Group 1, passes `build-plan-verify`, `build-plan-verify-holistic`, and `build-holistic-gate`, with matching results proving every required test, observability check, documentation update, and relevant index entry → Engine ticks all 5 `Mandatory Tasks (Testing & Documentation)` boxes and all 3 `🔒 Gate 3` boxes `[x]`.
4. Step 11 (`Build Challenge`, default `maxAttempts = 2`) runs Round 1 `bkit challenge merge`: Round 1 appends a `MEDIUM` fix task in Group 2 → Engine resets `Mandatory Tasks` and `🔒 Gate 3` to `[ ]` while keeping `Gate 2` and `Gate 4` `[ ]`; Group 2 then passes `build-plan-verify`, `build-plan-verify-holistic`, and `build-holistic-gate` → Engine re-ticks `Mandatory Tasks` and `🔒 Gate 3` `[x]` while keeping `🔒 Gate 2` `[ ]` because Challenge Round 2 has not yet run; Round 2 then finishes `bkit challenge merge` with `route: "none"` and a revision-bound review or gate-policy result proves that no gate was weakened → Engine ticks all 7 `🔒 Gate 2` boxes `[x]`.
5. Step 12 (`build-run-tests`) passes the local gate suite, with successful results also proving every separately listed automated command at the same relevant revision, and the operator later runs `bkit plans tick --plan=docs/plans/202612/42-widget-cache-plan.md --file=docs/plans/202612/logs/42-widget-cache/status.jsonl` → Step 12 ticks every `Verification Plan → Automated Tests` box and `Gate 4 — Verified` `[x]` while leaving `Manual Verification` boxes `[ ]`; the second `bkit plans tick` run leaves the file byte-identical and exits `0`.

**Outcome:** `docs/plans/202612/42-widget-cache-plan.md` has every applicable Pre-Flight, Gate 1, Gate 2, Mandatory Tasks, Gate 3, Automated Tests, and Gate 4 box verified and ticked `[x]`, human-owned `👤 ⚠️` boxes untouched by the engine, non-applicable Conditional boxes skipped cleanly, and `Manual Verification` boxes still `[ ]`.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A human sign-off box (`👤 ⚠️`) is still unticked | Engine never ticks human-owned boxes; `Gate 1 — Verified` stays unticked until human confirmation is present, which means a recorded owner plan review (`hasOwnerPlanReview`). A box ticked by hand with no such record, or a recommendation taken without asking (`assumed`), does not count. |
| A Conditional Pre-Flight item does not apply | Marked or skipped cleanly per trigger without blocking `Gate 1 — Verified`. |
| A plan re-enters build verify after a challenge round | Gate 2 / Gate 3 / Gate 4 boxes stay unticked (or reset) until the new round passes verification. |
| Re-running the ticking command on an already-ticked plan | Idempotent: leaves already-ticked boxes unchanged and exits 0. |
| An applicable Conditional Pre-Flight item or Core item lacks evidence or holds `PENDING` | Fails closed: the unsatisfied item and `Gate 1 — Verified` remain `[ ]` (and reset to `[ ]` if stale-ticked). |
| A dependency is declared in the manifest but missing from the existing lockfile, or the documentation table is complete without a dependency/toolchain version check | `Package Management` or `Dependency Versions`, respectively, remains or resets to `[ ]`, and Gate 1 stays pending; file existence and completed prose do not prove either condition. |
| A passing gate omits one custom Automated Tests command, or its result is unknown, unrelated, or from an earlier relevant revision | Only items whose actual execution and success the matching results prove can tick; the omitted or unproved item and Gate 4 remain or reset to `[ ]`. |
| Coverage thresholds are lowered without disabling a test and the holistic gate passes | `No gate weakened` and Gate 2 remain or reset to `[ ]`; an empty `disabledTestsIn` scan and a passing suite cannot replace a revision-bound review or gate-policy result for that condition. |
| `Prerequisite Plans` names another repo plan whose tasks are not all `[x]`, or holds a non-`None` reference with zero `docs/plans/.../*-plan.md` paths | Fails closed: `Prerequisite Plans` and `Gate 1 — Verified` stay `[ ]` until at least one `docs/plans/.../*-plan.md` path is matched and every named prerequisite plan exists with all tasks `[x]`. |
| Challenge Round 1 appends fix tasks under `maxAttempts > 1` and those tasks pass holistic verification before Round 2 runs | `Mandatory Tasks` and `Gate 3 — Verified` tick `[x]` on the holistic gate pass, while `Gate 2 — Verified` stays `[ ]` fail-closed until Round 2 finishes with `route: "none"` or `challengeDone` holds after final holistic verification. |
| The recorded owner plan review stops holding after `Gate 1 — Verified` was previously ticked (the owner's newest answer to the plan-review question is no longer `Accept`) | Re-running Stage 1 unticks the three Gate 1 confirmation boxes and `Gate 1 — Verified` while leaving the human boxes untouched. |
| A planned test has no proven red at challenge close and only receives a human-committed `TEST EXCEPTION` at Step 15 (`Summary`) | `Unproven tests` and `Gate 2 — Verified` stay `[ ]` at Step 11, then tick `[x]` at `build-summary` once the owner-committed `TEST EXCEPTION` clears every unproven test (a headless assumed accept without `TEST EXCEPTION` leaves both `[ ]`). |
| `.agents/docs.md` contains managed glob/placeholder entries (`docs/plans/{YYYYMM}/*.md`, `docs/templates/bkit-audit-*.md`) or gitignored local files | `Docs index accurate` checks concrete first-column `Doc` entries via `readProjectIndex` and skips globs, `{...}` placeholders, `Scope`-column prose references, gitignored files, and ungenerated optional reports (`docs/roadmap.md`, `.bkit/stats.md`). |
| Degenerate or standalone plans (`0` `EXTEND` rows in `Reuse Inventory`, `Documentation Updates: None` or pre-branch ledger rows, checklist-free plan stubs, or `bkit plans tick` outside a feature branch with no base ref) | `0` `EXTEND` rows and `Documentation Updates: None` (or ledger keys present in `docs/*.jsonl` via `readPlanRows`) pass once prerequisites hold; checklist-free plans stay byte-identical; missing git base refs fail closed on diff-dependent Gate 2 checks without crashing. |
| Checkboxes appear inside fenced code blocks or under `### Manual Verification` | Parser ignores fenced code spans/blocks and never ticks or resets `Manual Verification` checkboxes. |
| `bkit plans tick` is called with a missing `--plan` file or unknown `--stage` value | Exits `2` (`EXIT.USAGE`) with a diagnostic and writes nothing. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Parses Pre-Flight, Gate 1–4, Mandatory Tasks, Human Confirmation, and Automated Tests checkboxes while excluding Manual Verification and fenced code blocks | Unit | `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` | 1 |
| Extracts Documentation Consultation, Documentation Updates, Security & Privacy, Data Schema, Reuse Inventory cell details, and case-insensitive Architecture NEW headings without altering `InventoryRow` | Unit | `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` | 1 |
| Rewrites targeted plan checkboxes idempotently while preserving surrounding prose bytes and CRLF or LF line endings | Unit | `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` | 1 |
| `resetBuildGates` clears Gate 2, Mandatory Tasks, Gate 3, Automated Tests, and Gate 4 checkboxes to `[ ]` while leaving Human Confirmation, Gate 1, and Manual Verification untouched | Unit | `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` | 1 |
| Validates `TEST EXCEPTION` git-blame provenance via `exceptionRefusal` across both `TEST EXCEPTION`-only and `TEST FIRST` tasks while refusing uncommitted or workflow-step-commit lines | Unit | `.bkit/core/engine/commands/workflow/plan-evidence.test.ts` | 2 |
| Loads `plan-evidence.ts` and `tests.ts` directly without ESM circular-import TDZ errors while preserving `checkPlanText`, `planExistence`, `redEntries`, and `touchedTests` behavior | Unit | `.bkit/core/engine/commands/workflow/plan-evidence.test.ts` | 2 |
| Ticks verified Core and applicable Conditional Pre-Flight boxes and non-human Gate 1 boxes under `--stage=plan` while never ticking human sign-off boxes, and never Gate 1 Verified without a recorded owner plan review, even when every human box is ticked | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 3 |
| Skips non-applicable Conditional Pre-Flight items without blocking Gate 1 Verified once the owner plan review is recorded and unticks the Gate 1 confirmation boxes plus Gate 1 Verified when that review stops holding | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 3 |
| Fails closed on `PENDING` placeholders, missing Reuse Inventory `NEW` reasons, or bare/unfinished `Prerequisite Plans`, and leaves checklist-free or already-satisfied plans byte-identical on re-run | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 3 |
| Rejects an existing lockfile missing a newly declared dependency; Package Management needs actual synchronization evidence at the relevant revision | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 3 |
| Rejects a completed documentation table without dependency/toolchain version evidence; other applicable checklist mappings also need proof of their exact condition at the relevant revision | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 3 |
| `bkit plans tick` exits `2` (`EXIT.USAGE`) and writes nothing when `--plan` does not exist or `--stage` is unrecognized | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 3 |
| Ticks Gate 2 boxes only after final challenge completion or clean `route: "none"` with proven reds or human `TEST EXCEPTION`, failing closed between Challenge Round 1 fixes and Round 2 | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 4 |
| Fails closed on Gate 2 `No gate weakened` when working-tree diff adds composed skip markers, removes committed test assertions, or lowers a coverage threshold despite a passing holistic gate and no disabled tests; requires a matching review or gate-policy result | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 4 |
| Ticks Mandatory Tasks and Gate 3 boxes using `readProjectIndex` concrete docs while ignoring glob, placeholder, and gitignored `.agents/docs.md` rows and failing closed on unapplied doc updates | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 4 |
| Ticks each Verification Plan Automated Tests item only with matching successful execution evidence and Gate 4 only when all items are proved after `build-run-tests`, while leaving Manual Verification unticked and resetting stale Gate 2–4 boxes on failed prerequisites | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 4 |
| A passing gate with one custom automated command omitted, an unrelated result, or a stale result leaves that item and Gate 4 pending | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 4 |
| `workflows promote --workflow=plan` ticks verified Pre-Flight and non-human Gate 1 boxes on the canonical plan while keeping human boxes unticked and leaving checklist-free plans byte-identical | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| `steps finish` ticks Pre-Flight and non-human Gate 1 boxes on `plan-generate` and `plan-apply-review` `plan-v*.md` artifacts | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 5 |
| `steps finish` ticks Gate 1 on `build-plan-convert` with an owner plan review already recorded and on the `build-decision` that settles the plan-review pause, Gate 3 on in-flight passing `build-holistic-gate`, and Gate 2 plus Gate 4 across `build-holistic-gate`, `build-run-tests`, and `build-summary` | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 5 |
| `steps finish` resets Gate 2–4 on build remediation or failed `build-holistic-gate`, skips `--commit=none` or out-of-scope plan paths, keeps the task ticks that `build-plan-verify` makes in the same write, and restores plan bytes when `writeStepRow` fails | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 5 |
| `challenge merge` ticks Gate 2 when `route` is `none` with `status.jsonl` after holistic pass and leaves status-less plans untouched | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 6 |
| `challenge merge` resets Gate 2–4 boxes when `fixTasks` are added or reopened after the overflow guard without mutating overflow pauses | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 6 |
| `addTakeoverTasks` resets Gate 2, Mandatory Tasks, Gate 3, Automated Tests, and Gate 4 checkboxes whenever takeover task blocks are written to the plan | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 6 |
| End-to-end CLI `plan-generate`, plan `promote`, `build-plan-convert`, and the plan-review `build-decision` verify Pre-Flight and Gate 1 fail-closed around the recorded owner plan review, un-ticking, and Conditional skipping in a real Git checkout | Integration | `.bkit/core/engine/commands/workflow/plans-tick.integration.test.ts` | 7 |
| End-to-end CLI build holistic verify, two-round challenge reset and final completion, `build-run-tests`, and idempotent `bkit plans tick` re-run tick Gate 2–4 only with matching per-condition proof while preserving Manual Verification | Integration | `.bkit/core/engine/commands/workflow/plans-tick.integration.test.ts` | 7 |
| Real CLI runs leave Package Management and Gate 1 pending when an actual frozen-lockfile check rejects an added dependency absent from the lockfile | Integration | `.bkit/core/engine/commands/workflow/plans-tick.integration.test.ts` | 7 |
| Real CLI runs leave Dependency Versions and Gate 1 pending for a complete consultation table without version results; matching successful version results then permit the affected ticks | Integration | `.bkit/core/engine/commands/workflow/plans-tick.integration.test.ts` | 7 |
| Real CLI runs leave No gate weakened and Gate 2 pending for a lowered coverage threshold despite a passing suite and no disabled tests | Integration | `.bkit/core/engine/commands/workflow/plans-tick.integration.test.ts` | 7 |
| Real CLI runs leave an omitted custom automated command and Gate 4 pending after a passing gate; a matching successful custom-command result and its actual filesystem marker then permit the affected ticks | Integration | `.bkit/core/engine/commands/workflow/plans-tick.integration.test.ts` | 7 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like. _(Confirmed by owner on 2026-12-16)_

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

No breaking changes to existing CLI commands, flags, JSONL schemas, or workflow files. Proposed additions and names:

- **CLI verb:** `bkit plans tick --plan=<path> [--stage=all|plan|gate2|gate3|gate4] [--file=<status.jsonl>]` in `.bkit/core/engine/commands/workflow/plans.ts` (`use: "by-hand"`, camelCase stdout keys `plan`, `stage`, `ticked`, `unticked`, `skipped`, `gate1Verified`, `gate2Verified`, `gate3Verified`, `gate4Verified`).
- **Pure parser and reset exports in `.bkit/core/engine/commands/workflow/plan-blocks.ts`:** `parsePlanChecklists`, `rewritePlanCheckboxes`, `resetBuildGates`, `reuseInventoryDetails`, `documentationConsultation`, `documentationUpdates`, `securityAndPrivacy`, `dataSchemaSections`, and `architectureNewFiles` (preserving existing `InventoryRow` shape `{ line, files, decision }` unchanged).
- **Acyclic shared evidence helper `.bkit/core/engine/commands/workflow/plan-evidence.ts` (+ `.test.ts`):** `checkPlanText`, `inventoryNewFiles`, `planExistence`, `planCaps`, `readTestFirst`, `runPlanPath`, `RED_PROVEN`, `redEntries`, `redKey`, `redTestsOf`, `lockBaselines`, `touchedTests`, and `exceptionRefusal` (all re-exported from `tests.ts` for backwards compatibility).
- **Engine helper in `.bkit/core/engine/commands/workflow/plans.ts`:** `tickPlanGates`.
- **Integration test file:** `.bkit/core/engine/commands/workflow/plans-tick.integration.test.ts`.

**Sensitive-file changes:**

- **Not approved yet:** this list was added on 27 December 2026, after the confirmation below, so that tick does not cover it. These files need the owner's approval at build time.
- `.bkit/core/engine/commands/workflow/tests.ts` (holds the checks that judge plans, planned tests and `TEST EXCEPTION` lines), Task 2: moves the listed read-only check helpers to `plan-evidence.ts` and re-exports them, with no change to what any check accepts.
- `.bkit/core/engine/commands/conventions.test.ts` (a repo convention check), Task 2: adds `plan-evidence.ts` to `HELPER_SOURCES`, the list of helper files that export no command.
- `.bkit/version` (the file hashes that `bkit check` compares), Task 6: re-pinned by `pnpm tsx .bkit/core/engine/cli.ts upgrade`, with no hand edit.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above. _(Confirmed by owner on 2026-12-16)_

---

## 👤 ⚠️ Open Questions & Assumptions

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

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above. _(Confirmed by owner on 2026-12-16: Q1:A)_

---

## Alternative Approaches & Recommendations

- **Adding explicit `bkit plans tick` shell sub-steps to `.bkit/core/workflows/bkit-plan.md` and `.bkit/core/workflows/bkit-build.md` (rejected):** `scripts/gate/bkit-text-ceiling.json` caps the words of `workflows` (`58587`) and `prompts` (`86744`), and unstaged subagent steps fail `agent-text-ceiling.test.ts` on both net word growth and net word shrinkage (`agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`). Wiring `tickPlanGates` and `resetBuildGates` directly into the existing lifecycle commands (`steps finish`, `workflows promote`, `challenge merge`, and `addTakeoverTasks`) enforces Project Goals (`Engine over agents`, `Checks over instructions`, `Fewer tokens`) with zero workflow/prompt token overhead and zero risk of an orchestrator skipping a sub-step, while still exposing `bkit plans tick` for direct CLI runs and tests.
- **Having `@bkit-plan-generate` and `@bkit-build-plan-verify` edit Gate 1–4 checkboxes in their prompts (rejected):** `.bkit/core/prompts/bkit-build-plan-verify.md` explicitly mandates `NEVER edit the plan`, and model-driven checkbox editing cannot deterministically enforce fail-closed provenance checks (such as git-blame `TEST EXCEPTION` checks, `disabledTestsIn` gate-weakening checks, or `status.jsonl` `test-run` SHA checks) or guarantee resets on challenge and takeover rounds.
- **Mutating `bkit tests plan-check` to rewrite `--plan` in place (rejected):** `tests plan-check` is a read-only validator invoked mid-build (`Step 8 sub-step 7`, `Decision Pause`) and across unit suites that expect `--plan` bytes to remain untouched. Keeping `tests plan-check` read-only and running `tickPlanGates` inside mutating lifecycle verbs (`steps finish`, `workflows promote`, `challenge merge`, `addTakeoverTasks`) and `bkit plans tick` preserves clean command separation.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Workflow prompt gate checklists (`### 🔒 Gate N — …` inside `.bkit/core/workflows/bkit-*.md`) | Shipped workflow prompt files are read-only orchestrator instructions, not per-feature mutable plan documents; declared out of scope in `#1140`. | Declared out of scope in `#1140` (`docs/deferrals.jsonl` key `1140-workflow-prompt-gate-checklists-stay-read-only`). |
| `Manual Verification` checkboxes at the end of generated plans (`### Manual Verification`) | Owner-run advisory checks that never gate merge or plan approval per `docs/templates/bkit-plan.md` and `#1140`. | Declared out of scope in `#1140` (`docs/deferrals.jsonl` key `1140-plan-manual-verification-boxes-stay-owner-advisory`). |
| Pausing `/bkit-build` until the owner has reviewed the plan | `#1140` reads the recorded owner review and leaves `Gate 1 — Verified` unticked fail-closed; it adds no pause and changes no pause or headless policy. | Already on `dev`: [#909 — Build ignores the plan's unticked human-confirmation boxes](https://github.com/cbartens/bkit/issues/909) landed the Step 4 `PLAN_REVIEW` pause and `hasOwnerPlanReview` in `963ad9417` (`docs/deferrals.jsonl` key `909-build-entry-gate-on-unticked-human-confirmation-boxes`, `CLOSED`). |
| Fixing `gappedTasks` Markdown `tests green` accepted-test gap parsing in `.bkit/core/engine/commands/workflow/tasks.ts` | Separate task-verification bug unrelated to non-task plan checklist parsing or `addTakeoverTasks` Gate 2–4 resets; no `#1140` criterion depends on it. | Already fixed on `dev` in `f5aa56aad` (`docs/failures.jsonl` key `tasks-tick-markdown-accepted-tests-misread-as-gaps` and `docs/deferrals.jsonl` key `1140-tasks-tick-markdown-accepted-tests-gap-parser-fix`, both `CLOSED`). |
| Changing `steps.ts`'s `bkit:generate` hook or `scripts/graphify/bkit-graphify.sh` (`refresh`) to read the unstaged working tree instead of `git write-tree` | Separate producer-tooling design trade-off between partial-stage human pre-commit runs and unstaged subagent code steps; `#1140` uses `bkit-graphify.sh build && register` directly in its runbook. | Separate tooling cycle tracked in `docs/knowledge.jsonl` key `bkit-generate-graph-refresh-reads-index-not-worktree` and `docs/deferrals.jsonl` key `1140-graph-refresh-worktree-vs-staged-index-in-bkit-generate`. |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Audit workflow prompt gate checklists (`C5. Checklists the model ticks`) | [#1012 — Project goals audit](https://github.com/cbartens/bkit/issues/1012) item C5 (`plan-related-issues.md`) | Gate checklist verification in `plan-blocks.ts`, `plans.ts`, and `steps.ts` | Keep separate; `#1140` verifies plan checklists without editing read-only workflow prompt checklists. |
| Interactive chat prompts for the plan template's `👤 ✅ Human Confirmation` checkboxes | `docs/deferrals.jsonl` key `895-plan-human-confirmation-checkboxes-stay-a-document-gate` | `👤 ⚠️` / `👤 ✅ Human Confirmation` checkboxes located, and never changed, by `plan-blocks.ts` and `plans.ts` | Keep deferred; `#1140` never auto-ticks `👤 ⚠️` boxes or converts them into chat questions. It reads the answer that the existing plan-review pause records. |
| Fill-in authoring instructions for plan and audit templates | `docs/deferrals.jsonl` key `887-plan-audit-template-instructions` (`CLOSED`, landed in `9ac4ad6ad`) | `.bkit/core/docs/templates/bkit-plan.md` checkbox sections | Nothing to add; `#1140` keeps `bkit-plan.md` template prose unchanged and verifies existing labels in the engine. |
| Task marking on accepted existing tests in Markdown `tests green` reports | `docs/failures.jsonl` key `tasks-tick-markdown-accepted-tests-misread-as-gaps` (`CLOSED`, landed in `f5aa56aad`) | `.bkit/core/engine/commands/workflow/tasks.ts` (`tasks tick --green`) touched in TASK 6 | Nothing to add; TASK 6 only hooks `addTakeoverTasks` in `tasks.ts` and does not alter `gappedTasks` parsing in `tasks tick`. |
| Intermittent load-induced test timeout in `steps.test.ts` | `docs/failures.jsonl` key `test-timeout-f400be5ac8da37ee` (`CLOSED`) | `.bkit/core/engine/commands/workflow/steps.test.ts` updated in TASK 5 | Nothing to add; keep new `steps.test.ts` cases lightweight and isolated without widening suite load. |
| `bkit-plan-update` stub retaining prior verdict header in `plan-v3-checked.md` | `docs/failures.jsonl` key `plan-update-stub-keeps-prior-verdict-header` (direct ledger query beyond clamped `related-failures.md` tail) | `/bkit-plan` Step 6 artifact handling | Keep separate; prompt/stub issue in `@bkit-plan-update`, unrelated to engine gate-box ticking. |

## Security & Privacy

- [ ] **New API Route** — an auth guard (e.g., a `requireMember`-style check). **If** the route is auth-adjacent → a rate limit as well.
- [ ] **New DB Table/Column** — a deny-by-default row or tenant access policy (e.g., a row-level policy in the database), scoped to the tenant.
- [ ] **Role-Gated Mutation** — the role is checked at the API layer.
- [ ] **User Input** — validated against a schema in the handler (e.g., the schema library's parse call).
- [ ] **PII** — kept out of logs, and the audit or CDC trigger is updated for new monitored columns.
- [ ] **Redirect URL** — validated against an allow-list.
- [ ] **Webhook** — the signature is verified, and the secret is in the env schema.
- [ ] **New Secret/Env Var** — in the env schema and in the project's secret manager.

None — no new routes, DB writes, secrets, or user input. `bkit plans tick` validates `--plan`, `--stage`, and `--file` flags locally, resolves repository paths safely without shell interpolation, and runs any Git reads via `runGit` / `git` argv arrays (`docs/security.md` § Input validation, § Shell Injection).

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** No new runtime or development dependencies are planned; a successful check proving `package.json` and `pnpm-lock.yaml` synchronization at the repaired revision remains to be recorded.
- [ ] **Dependency Versions:** Historical planning receipts report toolchain checks (`node v24.16.0`, `pnpm 10.34.9`, `git 2.56.0`, `gh 2.102.0`) and `pnpm bkit:deps:outdated` (routine dev-only updates on `vitest`, `@vitest/coverage-v8`, `oxlint`, `oxlint-tsgolint`, `prettier`, `lint-staged`, `@types/node`, and `vite`). A matching result for the repaired revision remains to be recorded; this repair runs no version or dependency check.
- [ ] **Existing-Solution Search (reuse over duplicate):** The recorded planning searches cover `.bkit/core/engine/commands/workflow/`, `.bkit/core/engine/install/project-docs.ts`, `docs/capabilities.md`, and `.bkit/core/.bkit/cli.md`; `Reuse Inventory` records `EXTEND` on existing modules, plus `NEW` acyclic `plan-evidence.ts` + `plan-evidence.test.ts` and `plans-tick.integration.test.ts`. The revised per-condition evidence requirements remain to be verified.
- [ ] **User Context:** Q1 and explicit assumptions remain in `Open Questions & Assumptions`; verification of all target-file access and source requirements at the repaired revision remains pending.
- [ ] **Project Context:** Historical planning queries covered `docs/decisions.jsonl` (`1113-keep-plan-gate-boxes-drop-check-gates-first-from-plan-tasks`) and active `docs/knowledge.jsonl`, `docs/deferrals.jsonl`, and `docs/failures.jsonl` rows (`workflow-ledgers-importing-tests-closes-a-steps-cycle`, `tests-command-shared-lock-classifier-import-direction`, `bkit-generate-graph-refresh-reads-index-not-worktree`, `slop-gate-suppression-flags-skip-literals-in-test-fixtures`, `scan-diff-removal-case-diffs-a-commit-not-the-branch`, `a-plan-line-reads-an-escaped-backtick-inside-a-code-span-not-a-double-backtick-span`, `escaped-backticks-inside-a-code-span-are-retokenised-by-prettier`, `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`, `plan-test-first-gt-separator-splits-as-junit-suite-path`, `dogfood-template-mirrors-need-install-after-a-core-template-or-core-bkit-doc-edit`, `895-plan-human-confirmation-checkboxes-stay-a-document-gate`). Revalidation against the repaired plan remains pending.
- [ ] **Project Documents:** `Documentation Consultation` retains the planning sources and records the topics re-consulted for this repair. Verification of every required assessment and the revised strategy remains pending.
- [ ] **Prerequisite Plans:** None. Verification against the repaired plan remains pending.

### Conditional

- [ ] **Secrets & Env Vars:** Not applicable — no secrets, tokens, or environment variables are added or read.
- [ ] **Schema State:** The plan reads existing `status.jsonl` (`step-done`, `test-run`, `runtime-resolved`, `decision-counts`, `decision-answer`), `docs/decisions.jsonl`, and `docs/deferrals.jsonl` schemas with no new persistent ledger kind or field. Verification of the revised evidence reads against `docs/data-schema.md` and `.bkit/jsonl.md` remains pending.
- [ ] **Architecture & UI:** Command logic stays in `.bkit/core/engine/commands/workflow/` with no UI. Verification against `docs/architecture.md`, `.bkit/core/.bkit/cli.md` synchronization, and future `dist/`/mirror rebuilds remains pending.
- [ ] **Observability:** The planned structured stdout and bounded `[bkit-plans]` diagnostics must be verified against `docs/observability.md`; their implementation and zero-PII behaviour are not yet proved.
- [ ] **Deployments & Setup:** Verification against `docs/deployments.md` must prove that the existing pre-push and CI lanes (`bkit-tests-static`, `bkit-tests-unit`, `bkit-tests-integration`) exercise the new tests. No CI YAML changes are planned.
- [ ] **Notifications:** Not applicable — bkit has no alert or toast tier.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes — CLI command ownership, package boundaries, and file placement | `docs/architecture.md` § Package boundaries, § File placement | re-consulted — consumer checks use declared scripts; evidence evaluation stays in existing command ownership | TASK 3 and TASK 4 evaluate existing results without adding a stack-specific runner or persistent format. |
| Technology | `docs/technology.md` | yes — package synchronization, actual version checks, TypeScript `dist/` build, and canonical source mirrors | `docs/technology.md` § Stack, § Build & Output, § Conventions | re-consulted — matching lockfile and frozen-install policy require actual tool evidence | TASK 3 requires revision-matched manifest/lock synchronization and dependency/toolchain version results; completed documentation cells alone are insufficient. |
| Security | `docs/security.md` | yes — CLI flag/path validation and subprocess argv safety | `docs/security.md` § Input validation, § Shell Injection | re-consulted — evidence paths and argv are validated as existing CLI input | TASK 3 and TASK 4 read result artifacts without executing commands copied from plan prose or interpolating shell text. |
| Testing | `docs/testing.md` | yes — Unit vs Integration tiers, actual execution evidence, and unchanged gate strength | `docs/testing.md` § Tiers this project has, § Where tests live, § Validated means executed, not "didn't fail", § Which tier does a behaviour need? | re-consulted — green execution must exercise the claimed condition and boundary | TASK 3, TASK 4, and TASK 7 include stale-lockfile, missing-version-check, lowered-threshold, and omitted-custom-command fixtures inside existing planned test cases. |
| Data schema | `docs/data-schema.md` | yes — reading revision-bound `status.jsonl` events and `docs/{decisions,deferrals,knowledge}.jsonl` rows | `docs/data-schema.md` § Checkout records; `.bkit/core/.bkit/jsonl.md` § Read Idiom, § Write Idiom | re-consulted — existing `test-run` `tested`, `scope`, `log`, `artifact`, and `localEvidence` carry execution provenance | TASK 3 and TASK 4 validate the applicable existing results and snapshots; missing or unsupported evidence stays pending, with no new persistent ledger kind or field. |
| Observability | `docs/observability.md` | yes — CLI stdout/stderr signal contract and Gate 3 observability verification rule | `docs/observability.md` § Signals, § Error tracking | covered | None. |
| Deployments | `docs/deployments.md` | yes — pre-push and CI verification path (`dist/` freshness and drift checks) | `docs/deployments.md` § Environments, § Release path | covered | None. |
| Capabilities & Components | `docs/capabilities.md` | yes — existing workflow engine modules and acyclic import graph check | `docs/capabilities.md` § Register, § Architecture — modules; `docs/areas.md` § Area breakdown | covered | Refresh capability graph from the working tree (`bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check`, updating `docs/capabilities.md` and `DETAILS.md`) and sync `.bkit/core/.bkit/cli.md` (`pnpm cli:sync`) in TASK 3 and TASK 6. |
| CLI & Authoring catalogs | `.bkit/cli.md` | yes — `bkit plans` verb table and agent-read markdown rules | `.bkit/core/engine/tools/cli-doc.ts`; `.bkit/core/.bkit/authoring.md` § All Agent-Read Files | covered | Update `.bkit/core/.bkit/cli.md` via `pnpm cli:sync` and mirror via `pnpm tsx .bkit/core/engine/cli.ts upgrade`. |
| UI Design | `docs/design.md` | no — CLI and Markdown checklist verification with no UI surface | `none` | none | None. |
| Setup & Noise | `docs/setup.md`, `docs/noise.md` | no — no local environment setup or signal-downgrade changes | `none` | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit has no database tables; persistent state lives in checkout Markdown documents and JSONL ledgers (`docs/data-schema.md`). Plan gate verification reads existing `status.jsonl` rows (`workflow-started`, `runtime-resolved`, `step-done`, `test-run`, `decision-counts`, `decision-answer`), the run's decision files and existing `docs/decisions.jsonl` / `docs/deferrals.jsonl` / `docs/knowledge.jsonl` ledgers, and rewrites only `- [ ]` / `- [x]` checkbox markers inside the target plan Markdown file.

### Data Schema Usage

- **Input (Read):** `docs/plans/{YYYYMM}/{FID}-plan.md` (and `plan-v1-draft.md` / `plan-v2-reviewed.md`), `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`runtime-resolved`, `step-done`, `test-run`, including existing `tested`, `scope`, `log`, `artifact`, and `localEvidence`; `decision-counts` and `decision-answer`), the `{workflow}-decision-{RUN}-{N}.md` files beside it, referenced verification/review artifacts, `docs/decisions.jsonl`, `docs/deferrals.jsonl`, `docs/knowledge.jsonl`, `.agents/docs.md`, `package.json`, and ecosystem lockfiles (`pnpm-lock.yaml` / `package-lock.json` / `yarn.lock` / `bun.lock*` / `Cargo.lock` / `go.sum` / `uv.lock`).
- **Output (Write):** Checkbox state markers (`- [ ]` ↔ `- [x]`) in `docs/plans/{YYYYMM}/{FID}-plan.md` (and `plan-v1-draft.md` / `plan-v2-reviewed.md`).

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Pure Markdown parsing, byte-preserving checkbox rewriting, and `resetBuildGates` for Pre-Flight, Gate 1–4, Mandatory Tasks, Human Confirmation, Consultation, Updates, Security, Data Schema, Reuse Inventory details, and Automated Tests sections | `.bkit/core/engine/commands/workflow/plan-blocks.ts` | `git grep -l parsePlanBlocks .bkit/core/engine/`, `git grep -l reuseInventory .bkit/core/engine/`, `docs/capabilities.md` | `parsePlanBlocks`, `reuseInventory`, `derivedTestMatrix`, `supersessionInventory`, `outOfScope` in `.bkit/core/engine/commands/workflow/plan-blocks.ts` — parse task blocks and plan tables, missing non-task checklist/section parsers, checkbox line rewriter, and pure `resetBuildGates` | EXTEND | Add `parsePlanChecklists`, `rewritePlanCheckboxes`, `resetBuildGates`, `reuseInventoryDetails`, `documentationConsultation`, `documentationUpdates`, `securityAndPrivacy`, `dataSchemaSections`, and case-insensitive `architectureNewFiles` in leaf `plan-blocks.ts` without importing `node:fs` or command modules and without changing `InventoryRow`. |
| Acyclic read-only plan, red-test, lock-baseline, and `TEST EXCEPTION` provenance helpers shared by `tests.ts` and `plans.ts` | `.bkit/core/engine/commands/workflow/plan-evidence.ts` | `git grep -n checkPlanText .bkit/core/engine/commands/workflow/`, `git grep -n exceptionRefusal .bkit/core/engine/commands/workflow/`, inspected ESM import graph across `commands/workflow/*.ts` and `HELPER_SOURCES` in `conventions.test.ts` | `tests.ts` (owns `checkPlanText`, `inventoryNewFiles`, `planExistence`, `planCaps`, `readTestFirst`, `RED_PROVEN`, `redEntries`, `touchedTests`, and private `exceptionRefusal`), `open-decision.ts` (owns `runPlanPath`, which `tests.ts` re-exports) and `plan-blocks.ts` (pure parser with zero `node:fs` contract) | NEW | Reason (b): importing `tests.ts` from `plans.ts` while `steps.ts`, `workflows.ts`, and `challenge.ts` import `plans.ts` closes ESM cycles (`plans -> tests -> steps -> challenge -> context/workflows -> steps`) that crash built CLI startup with `EXIT_COMMIT` / `EXIT_NO_RECORD` / `PLAN_TASKS_STEP` TDZ errors, and adding `node:fs`/Git I/O to `plan-blocks.ts` breaks `plan-blocks.test.ts`'s pure-module contract. |
| Unit tests for acyclic `plan-evidence.ts` helpers and `exceptionRefusal` provenance | `.bkit/core/engine/commands/workflow/plan-evidence.test.ts` | `git ls-files '.bkit/core/engine/commands/workflow/*evidence*.test.ts'`, checked `conventions.test.ts` colocated helper test requirement | `tests.test.ts` — exercises `bkit tests` verbs through `tests.ts`, not direct acyclic helper imports | NEW | Reason (b): `conventions.test.ts` requires a colocated `.test.ts` next to every `commands/workflow/*.ts` source (`plan-evidence.ts`), and testing `tests.ts` alone does not isolate direct-import ESM load order on `plan-evidence.ts`. |
| Re-export shared plan-evidence symbols from `tests.ts` and register `plan-evidence.ts` in `HELPER_SOURCES` | `.bkit/core/engine/commands/workflow/tests.ts` | `git grep -n "./tests" .bkit/core/engine/`, `git grep -n HELPER_SOURCES .bkit/core/engine/commands/conventions.test.ts` | `tests.ts` (existing public exports consumed by `steps.ts`, `tasks.ts`, `challenge.ts`, `summary.ts`, `run-facts.ts`, `context.ts`) and `HELPER_SOURCES` in `conventions.test.ts` | EXTEND | Re-export all moved helpers (plus newly exported `exceptionRefusal`, covering both `TEST EXCEPTION`-only and `TEST FIRST` tasks) from `tests.ts` so existing importers stay unchanged, and register `commands/workflow/plan-evidence.ts` in `conventions.test.ts`. |
| Fail-closed Stage 1–4 checklist verification (`tickPlanGates`) and `bkit plans tick` CLI verb | `.bkit/core/engine/commands/workflow/plans.ts` | `git grep -n plansCommand .bkit/core/engine/commands/`, `git grep -n tasksCommand .bkit/core/engine/commands/`, read `.bkit/core/.bkit/cli.md` | `plansCommand` in `.bkit/core/engine/commands/workflow/plans.ts` (`parse`, `comment`, `summary`, `unreviewed`), `hasOwnerPlanReview` in `open-decision.ts` (already imported by `plans.ts`: whether the owner's plan review is recorded) and `tasksCommand` in `tasks.ts` (`tick` for `TASK N` headings only) | EXTEND | Extend `plans.ts` with `tickPlanGates` (including `pendingStep` in-flight step context) and the `tick` verb on `plansCommand`, reading the owner's review through `hasOwnerPlanReview` and importing only acyclic lower helpers (`plan-blocks.ts`, `plan-evidence.ts`, `open-decision.ts`, `ledgers.ts`, `branches.ts`, `step-table.ts`, `status.ts`, `project-docs.ts`, `package-manager.ts`, `settings.ts`). |
| Automatic stage ticking, re-entry resets, and rollback-safe plan writes on step completion (`plan-generate`, `plan-apply-review`, `build-plan-convert`, `build-decision`, `build-holistic-gate`, `build-run-tests`, `build-summary`, and build fix/verify steps) | `.bkit/core/engine/commands/workflow/steps.ts` | `git grep -n writeStepRow .bkit/core/engine/commands/workflow/steps.ts`, `git grep -n "finish:" .bkit/core/engine/commands/workflow/steps.ts` | `finish` in `.bkit/core/engine/commands/workflow/steps.ts` — validates step outputs, ticks verified tasks on `build-plan-verify` / `build-plan-verify-holistic` through `preparePlanTick` with plan-byte rollback, and commits step changes via `writeStepRow`, missing plan gate evaluation/reset | EXTEND | Call `tickPlanGates` / `resetBuildGates` inside `finish` before `writeStepRow` (with `pendingStep` context, `top`/`docs/plans/` containment, `ownSet` check, and `--commit=none` skip), extending the existing `planTick` single write and byte restore instead of adding a second one. |
| Canonical plan promotion Stage 1 verification during `/bkit-plan` Close Workflow | `.bkit/core/engine/commands/workflow/workflows.ts` | `git grep -n "function promoteVerb" .bkit/core/engine/commands/workflow/workflows.ts` | `promoteVerb` in `.bkit/core/engine/commands/workflow/workflows.ts` — stamps anchor and copies highest draft to `docs/plans/{YYYYMM}/{FID}-plan.md`, missing Pre-Flight and Gate 1 sync | EXTEND | Run `tickPlanGates` (`stage: "plan"`) on `final` in `promoteVerb` (`workflow === "plan"`) before stamping and copying, staying a byte-identical no-op on checklist-free fixtures. |
| Gate 2 ticking on clean challenge close and Gate 2–4 reset when challenge findings add or reopen fix tasks | `.bkit/core/engine/commands/workflow/challenge.ts` | `git grep -n appendTasks .bkit/core/engine/commands/workflow/challenge.ts`, `git grep -n challengeCommand .bkit/core/engine/commands/workflow/challenge.ts` | `challengeCommand` (`merge`) in `.bkit/core/engine/commands/workflow/challenge.ts` — merges challenge findings into `--plan`, missing Gate 2 ticking on `route: "none"` and Gate 2–4 reset on `fixTasks` | EXTEND | Call `resetBuildGates` (from `plan-blocks.ts`) when `fixTasks.length > 0` after the overflow and `planProblems` guards, and call `tickPlanGates` (`stage: "gate2"`, pending `build-challenge` `route: "none"`) when `route === "none"` and `{log}/status.jsonl` exists. |
| Gate 2–4 reset when contradicted planned tests allocate takeover tasks | `.bkit/core/engine/commands/workflow/tasks.ts` | `git grep -n "addTakeoverTasks" .bkit/core/engine/commands/workflow/tasks.ts` | `addTakeoverTasks` in `.bkit/core/engine/commands/workflow/tasks.ts` — appends pure takeover tasks to `--plan`, missing Gate 2–4 reset | EXTEND | Call `resetBuildGates` (from pure `plan-blocks.ts`, adding zero command-module edges) on `text` inside `addTakeoverTasks` whenever takeover task blocks are written. |
| End-to-end CLI integration tests across temporary Git checkouts | `.bkit/core/engine/commands/workflow/plans-tick.integration.test.ts` | `git ls-files '*plans*integration*'`, `git ls-files '.bkit/core/engine/commands/workflow/*.integration.test.ts'` | None — searched `.bkit/core/engine/commands/workflow/` (13 integration test files, none for `bkit plans`; `plans.test.ts` is unit-only) | NEW | Reason (a): no integration test file exists for `bkit plans` or multi-stage plan/build checklist ticking across real Git checkouts. |

## Architecture & Component Changes

All checklist parsing, acyclic evidence helpers, and fail-closed verification live in `.bkit/core/engine/commands/workflow/` and expose both automatic lifecycle hooks and the `bkit plans tick` CLI verb, keeping `.bkit/core/workflows/*.md`, `.bkit/core/prompts/*.md`, and `.bkit/core/docs/templates/bkit-plan.md` unchanged.
**Ledger rows:** `1140-engine-plan-gate-ticking-via-plans-tick-and-lifecycle-hooks`, `1140-workflow-prompt-gate-checklists-stay-read-only`, `1140-plan-manual-verification-boxes-stay-owner-advisory`, `909-build-entry-gate-on-unticked-human-confirmation-boxes`, `1140-tasks-tick-markdown-accepted-tests-gap-parser-fix`, `1140-graph-refresh-worktree-vs-staged-index-in-bkit-generate`

### Database Migrations

None.

### Engine & Workflows

Adds pure plan-checklist parsing and `resetBuildGates` in `plan-blocks.ts`, acyclic read-only plan/test-evidence helpers in `plan-evidence.ts` (+ `plan-evidence.test.ts`), fail-closed Stage 1–4 verification plus `bkit plans tick` in `plans.ts`, automatic hooks in `steps.ts`, `workflows.ts`, `challenge.ts`, and `tasks.ts`, CLI catalog sync in `.bkit/core/.bkit/cli.md`, refreshed capability graph in `docs/capabilities.md` and `DETAILS.md`, compiled `dist/` output, and unit + integration test coverage.

#### [MODIFY] `.bkit/core/engine/commands/workflow/plan-blocks.ts`

- **Existence Check:** File exists (760 lines); retains zero `node:fs` or command-layer imports (`plan-blocks.test.ts:435-438`) and keeps `InventoryRow` (`{ line, files, decision }`) unchanged (`plan-blocks.test.ts:454`).
- Add pure, fence-aware readers (`parsePlanChecklists`, `reuseInventoryDetails`, `documentationConsultation`, `documentationUpdates`, `securityAndPrivacy`, `dataSchemaSections`, `architectureNewFiles`) that locate checkbox lines (`1`-based line numbers, bold label supporting both `**Label:**` and `**Label** —`, current `[ ]` / `[x]` state, trailing body text) and section metadata (matching `#### [new]` case-insensitively) under:
  - `## 👤 ⚠️ Acceptance Scenario` → `### 👤 ✅ Human Confirmation`
  - `## 👤 ⚠️ Breaking Changes & Naming Review` → `### 👤 ✅ Human Confirmation`
  - `## 👤 ⚠️ Open Questions & Assumptions` → `### 👤 ✅ Human Confirmation`
  - `## Security & Privacy` (checkbox rows plus `None` justification text)
  - `## Pre-Flight / Dependencies` (`### Core` and `### Conditional`)
  - `### 🔒 Gate 1: Prerequisites Check`, `### 🔒 Gate 2: Code Implementation Check`, `**Mandatory Tasks (Testing & Documentation):**`, `### 🔒 Gate 3: Testing & Documentation Check`, `## Verification Plan` → `### Automated Tests`, and `### 🔒 Gate 4: Automated Verification Check`
- Explicitly stop `Automated Tests` scanning before `### 🔒 Gate 4` and `### Manual Verification` so `Manual Verification` checkboxes are never collected, ticked, or reset.
- Add `rewritePlanCheckboxes(text, updates)` that flips only `- [ ]` ↔ `- [x]` on targeted `1`-based lines while preserving CRLF/LF endings and every surrounding byte, and add pure `resetBuildGates(text)` that resets `Gate 2`, `Mandatory Tasks`, `Gate 3`, `Automated Tests`, and `Gate 4` checkboxes to `[ ]` while leaving `👤 ⚠️`, `Pre-Flight`, `Gate 1`, and `Manual Verification` untouched.

#### [NEW] `.bkit/core/engine/commands/workflow/plan-evidence.ts`

- **Reuse Check:** `Reuse Inventory` row 2 (`Acyclic read-only plan, red-test, lock-baseline, and TEST EXCEPTION provenance helpers shared by tests.ts and plans.ts`) — reason (b): importing `tests.ts` from `plans.ts` closes ESM cycles with `steps.ts`, `context.ts`, `challenge.ts`, and `workflows.ts` that trigger startup TDZ crashes, and `plan-blocks.ts` forbids `node:fs` I/O.
- Extracts `checkPlanText`, `inventoryNewFiles`, `planExistence`, `planCaps`, `readTestFirst`, `RED_PROVEN`, `redEntries`, `redKey`, `redTestsOf`, `lockBaselines`, `touchedTests`, and newly exported `exceptionRefusal` (supporting both `TEST EXCEPTION`-only tasks and `TEST FIRST` + `TEST EXCEPTION` tasks), and re-exports `runPlanPath` from `./open-decision.js`, where it already lives. Imports only `node:*`, `../lib.js`, `../../shared/*`, `./plan-blocks.js`, `./test-blocks.js`, `./open-decision.js`, and `./status.js` (zero edges to `steps.ts`, `tests.ts`, `context.ts`, `challenge.ts`, `workflows.ts`, `tasks.ts`, or `plans.ts`).

#### [NEW] `.bkit/core/engine/commands/workflow/plan-evidence.test.ts`

- **Reuse Check:** `Reuse Inventory` row 3 (`Unit tests for acyclic plan-evidence.ts helpers and exceptionRefusal provenance`) — reason (b): required colocated test file for `plan-evidence.ts` under `conventions.test.ts` and direct-import ESM load-order verification.
- Covers `exceptionRefusal` provenance across `TEST EXCEPTION`-only and `TEST FIRST` tasks plus direct ESM module loading without TDZ errors.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests.ts` and `.bkit/core/engine/commands/conventions.test.ts`

- **Existence Check:** `tests.ts` exists (4670 lines); `conventions.test.ts` exists (343 lines).
- Re-export all moved helpers plus `exceptionRefusal` from `tests.ts` so every existing caller remains unchanged, and add `path.join("commands", "workflow", "plan-evidence.ts")` to `HELPER_SOURCES` in `conventions.test.ts`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/plans.ts`

- **Existence Check:** File exists (827 lines); it already holds the `parse`, `comment`, `summary` and `unreviewed` verbs and imports `hasOwnerPlanReview` from `./open-decision.js`.
- Add `tickPlanGates(opts)` (accepting optional `pendingStep?: { step: string; verdict?: string; failures?: number | null; route?: string }` for pre-commit `steps finish` and `challenge merge` calls, and returning a byte-identical no-op when a plan file has no checklist sections) implementing fail-closed stage rules:
  - **Human-owned boxes (`👤 ⚠️` / `👤 ✅ Human Confirmation`):** NEVER modified by `tickPlanGates` or `resetBuildGates`, and never evidence for Gate 1. The evidence is the recorded owner plan review.
  - **Evidence for every checklist mapping:** Tick an item only when a direct check or a recorded verification result proves that item's exact stated condition for the current plan requirements and relevant source/configuration state. Structural checks below are prerequisites, not substitutes for evidence of behaviour or completed work. Resolve existing result artifacts from the item's references or active-run `step-done` / `test-run` references, and require an unambiguous successful outcome covering that condition. Bind execution results to their actual command/scope and `tested` snapshot, validate `localEvidence` when present, and compare the current relevant inputs with the verified inputs; a timestamp, step-level `PASS`, or completed prose cell alone proves nothing. A review result must identify the exact condition and reviewed diff/revision. Ignore only engine-owned checkbox output changes when comparing inputs so a proven re-run remains idempotent; the recorded owner review and checklist text remain inputs. Missing, stale, ambiguous, unrelated, unsupported, or unexecuted evidence keeps or resets the item and its aggregate gate to `[ ]`; acceptance of a gap does not prove its condition. Read existing evidence without running arbitrary plan commands or introducing a persistent evidence schema.
  - **Pre-Flight Core (7 items):**
    - `Package Management`: line holds no `PENDING` or unreplaced bracket placeholder, the applicable manifest parses, and an applicable package-manager synchronization check or its recorded successful result proves declared packages and lockfile entries agree at the relevant manifest/lock revision. A recorded frozen-lockfile validation is sufficient only for the manifests/importers it actually checked; mere existence of `pnpm-lock.yaml`, `package-lock.json`, `yarn.lock`, `bun.lock`, `bun.lockb`, `Cargo.lock`, `go.sum`, or `uv.lock` is insufficient. Use the applicable ecosystem's evidence without assuming that `LOCKFILE_REGENERATE` proves synchronization. An unsupported ecosystem stays pending; a repository with no manifest may skip package synchronization only after a direct check proves that no package manifest applies (`Stack-agnostic`).
    - `Dependency Versions`: `Documentation Consultation` assesses `docs/technology.md` with non-`PENDING` cells, the item holds no `PENDING` or bracket placeholder, and actual dependency-outdated and applicable toolchain/stack-CLI version results are recorded for the current manifest and toolchain. Results must identify the versions checked and outdated-dependency outcome; a complete documentation table or a declaration that versions were checked is insufficient.
    - `Existing-Solution Search (reuse over duplicate)`: `Reuse Inventory` (`reuseInventoryDetails`) has ≥1 row, no `PENDING` or template placeholder, and non-empty `Search performed` and `Decision` on every row, with recorded search results proving that the in-repo, dependency, and ecosystem searches actually ran for the introduced capabilities.
    - `User Context`: `Acceptance Scenario` holds no `⚠️ MISSING:` or `PENDING`, `Open Questions & Assumptions` holds no `PENDING` or template placeholder, and `planExistence` finds 0 missing `READ` / `UPDATE` / `DELETE` files on unticked tasks (excluding files created by a depended-on task). Direct file-access checks and the source requirements/review must also prove the access and missing-information claims.
    - `Project Context`: `docs/knowledge.jsonl` and `docs/decisions.jsonl` (when present) are readable, `readPlanRows` (from `.bkit/core/engine/commands/workflow/ledgers.ts`) reports no unreadable line or missing ledger key, and the recorded consultation identifies the relevant rows actually read for this plan; readability alone is insufficient.
    - `Project Documents`: `Documentation Consultation` assesses all 4 required topics (`docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/testing.md`) with non-empty, non-`PENDING` cells, and `Derived Test Matrix` has valid header/rows. Require consultation/review evidence for the actual assessed sources and agreement with the testing strategy; missing or starter-only docs are recorded as such and never block by their absence alone.
    - `Prerequisite Plans`: body has no `PENDING` or bracket placeholder, and either starts with `None` / `` `None` `` or matches ≥1 `docs/plans/.../*-plan.md` path (failing closed on non-`None` text with zero matched plan paths) where every matched plan exists on disk with ≥1 task and all tasks `[x]`.
  - **Pre-Flight Conditional (6 items):** Each item's trigger derives from plan sections (`Secrets & Env Vars`: `Security & Privacy` checks `New Secret/Env Var` or `Webhook`, or `Documentation Consultation` marks a secrets doc `yes`; `Schema State`: `Database Migrations` or `Data Schema Usage`/`Changes` is not `None`, `New DB Table/Column` is checked, or `docs/data-schema.md` `Applies` starts with `yes`; `Architecture & UI`: `Architecture & Component Changes` is not `None`, or `docs/architecture.md` / `docs/design.md` `Applies` starts with `yes`; `Observability`: `docs/observability.md` `Applies` starts with `yes` or is in `Documentation Updates`; `Deployments & Setup`: `docs/deployments.md` or `docs/setup.md` `Applies` starts with `yes`, is in `Documentation Updates`, or `.github/workflows/` is modified; `Notifications`: notifications / `docs/noise.md` `Applies` starts with `yes` or is in `Documentation Updates`). When not applicable, leave the checkbox untouched, record its label in `skipped`, and do not let it block `Gate 1 — Verified`. When applicable, require both a complete corresponding section/consultation row and direct checks or revision-bound review/tool results for the stated condition: secret store and service-account roles, actual schema state, topology/UI alignment, required logs/audit/traces, release/CI/branch/setup alignment, or alert/toast tier alignment, respectively. Completed prose without those results cannot tick the item; keep/reset `[ ]` and block Gate 1 when proof is absent or contradicts `Not applicable` text.
  - **Gate 1 (7 items):** Tick `Acceptance Scenario confirmed`, `Breaking Changes confirmed`, and `Open Questions confirmed` together iff `hasOwnerPlanReview` (`open-decision.ts`) returns true for the run's `status.jsonl` and the `*-decision-{RUN}-{N}.md` files beside it (the same file set that `plans summary` reads), and reset all three to `[ ]` when it returns false. An assumed answer, an answer that is not `Accept`, ticked `👤 ✅ Human Confirmation` boxes with no recorded answer, or no readable `status.jsonl` (including `bkit plans tick` run without `--file`) leaves them `[ ]`. Verify `Security & Privacy checked` (no `PENDING`/placeholder and evidence for each applicable row, or a reviewed justified `None`), `Reuse Inventory complete` (complete table + 0 `inventory` problems in `checkPlanText`), and `Reuse reasons` (every `NEW` row cites `(a)`, `(b)`, or `(c)` without placeholder text and the recorded searches/contracts support that reason); tick `Gate 1 — Verified` iff all 6 Gate 1 items, all 7 Core items, and all applicable Conditional items hold.
  - **Gate 2 (7 items):** Requires ≥1 runbook task, all tasks in all groups `[x]`, holistic verification satisfied (latest `build-plan-verify-holistic` `PASS` or `CONCERNS` with `failures === 0`, or followed by a `build-decision` row with `route === "continue"` accepting holistic gaps), latest/pending `build-holistic-gate` `PASS`, and `Build Challenge` completed for the current plan state via `resumePoint` (`step-table.ts`), `grantCount` (`status.ts`), and `readBkitConfig` (`build.challenge.maxAttempts`): either (a) a `build-challenge` completion (or `pendingStep` `build-challenge` with `route === "none"`) occurred _after_ the latest code/remediate/holistic-gate step with zero open tasks, or (b) `challengeDone` is `true` (`round >= maxAttempts * (1 + grants)` merged) with all resulting tasks `[x]` and a subsequent passing holistic verify + gate (so Round 1 fixes passing holistic gate while Round 2 has not yet run never tick Gate 2). Verifies each box independently: `No bolt-on` (every case-insensitive `#### [NEW]` path and task `CREATE` path is in `inventoryNewFiles`), `Extensions landed` (passes when `Reuse Inventory` has 0 `EXTEND` rows; otherwise every `EXTEND` path exists, was modified in the working-tree/feature diff or updated by a `[x]` task, and revision-bound verification proves the promised extension landed in that artifact), `No gate weakened` (a revision-bound reviewed-change result or relevant gate-policy check explicitly proves the feature diff preserved verification strength, including coverage thresholds, gate script composition, runner/config exclusions, and enabled checks; `disabledTestsIn` over working-tree `git diff <featureBase>` must also be empty and holistic gate passed; fails closed when the base or the specific review/policy proof is missing, stale, unknown, or reports weakening), `Red before code` (every planned `TEST FIRST` test has a `RED_PROVEN` entry in `status.jsonl` or is cleared by a valid `TEST EXCEPTION`, and `TEST EXCEPTION`-only tasks pass `exceptionRefusal`), `Tests unchanged` (`touchedTests` reports 0 unapproved drifted tests), `Unproven tests` (every planned test lacking `RED_PROVEN` and every `TEST EXCEPTION`-only task is cleared by an unrefused human-committed `TEST EXCEPTION` per `exceptionRefusal`), and `Gate 2 — Verified` (all 6 above `[x]`). A passing suite plus an empty disabled-test scan never proves `No gate weakened`.
  - **Mandatory Tasks (5 items) & Gate 3 (3 items):** Requires all runbook tasks `[x]`, holistic verify satisfied (`failures === 0` with `Verdict` != `FAIL`, or owner/continued `build-decision` `route === "continue"`), and latest/pending `build-holistic-gate` `PASS`. Verifies `Derived Test Matrix` coverage (0 `matrix` problems in `checkPlanText`, every row's test is named by its task's `DONE WHEN`, and results prove those tests exist and execute), `Sweep existing tests` (the passing holistic gate's execution evidence covers the required existing tests), `Sweep new tests` (planned tests exist and execution evidence identifies their successful cases, without assuming that a passing gate ran every file), `Verify observability` (a revision-bound check/review proves the applicable error logging and tracing follow `docs/observability.md`, or proves non-applicability), `Update documentation` + `Docs updated` (`Documentation Updates` is `None`, or every concrete path exists, appears in the working-tree/feature diff or is a `docs/*.jsonl` ledger whose `**Ledger rows:**` keys pass `readPlanRows`, and revision-bound verification proves each required content update), `Docs index accurate` (`.agents/docs.md` exists, `readProjectIndex` is readable with 0 unparsed rows, every concrete first-column `Doc` path exists, and verification proves the relevant entries describe the current documents accurately; skip glob/placeholder paths containing `*` or `{...}`, `Scope`-column prose references, gitignored local files via `git check-ignore`, and ungenerated optional telemetry docs `docs/roadmap.md` / `.bkit/stats.md`), and `Gate 3 — Verified` (both Gate 3 items + all 5 Mandatory Tasks `[x]`).
  - **Verification Plan → Automated Tests & Gate 4 (1 item):** Requires all tasks `[x]`, Gate 3 / holistic gate satisfied, and an active-run `build-run-tests` `test-run` + latest/pending `step-done` with `verdict === "PASS"` and `failures === 0` (or `null` on zero-failure gate runs) after the latest code/remediate step. Evaluate each `### Automated Tests` checkbox independently: its matching result must prove actual successful execution of every command/check the item requires at the relevant revision. Resolve the recorded command/scope and exercised script composition against `package.json` at the `tested` snapshot; a suite result covers only checks whose execution its bound output actually proves, including nonzero executed counts where applicable. Separately listed migration, CLI, build, external, or custom checks need their own matching results unless execution by that suite is proved. Unknown command mappings, unrelated output, missing execution, stale inputs, or one omitted command keep/reset that item to `[ ]`; tick `Gate 4 — Verified` only when every Automated Tests item is proved. Never touch `### Manual Verification`.
  - **Resets & Idempotency:** Any box whose condition does not hold in an evaluated stage stays or resets to `[ ]` (never touching `👤 ⚠️` or `Manual Verification`); re-running on an already-satisfied or checklist-free plan writes nothing and exits `0`.
- Add `tick` verb to `plansCommand`: `bkit plans tick --plan=<path> [--stage=all|plan|gate2|gate3|gate4] [--file=<status.jsonl>]` (exits `2` / `EXIT.USAGE` writing nothing on missing `--plan` or unknown `--stage`).

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

- **Existence Check:** File exists (3148 lines). `finish` already ticks verified tasks on `build-plan-verify` and `build-plan-verify-holistic` when `--plan` is given: it prepares the new text with `preparePlanTick` (`tasks.ts`) before any tracker post, writes it just before `writeStepRow`, and writes the original text back when `writeStepRow` throws or returns a non-zero code.
- Build on that one write. On those two steps, apply `resetBuildGates` / `tickPlanGates` to `planTick.nextText`, not to the file on disk, so "open tasks" is judged after the tasks are ticked, and restore from `planTick.originalText`. The plan is then written even when no task was newly ticked but a gate box changed. The printed `ticked` list keeps holding task numbers only, and task ticking keeps running under `--commit=none` as it does today; only the gate boxes are skipped there.
- In `finish` (only when `commit !== "none"`, the resolved plan path sits inside `top` under `docs/plans/` and exists on disk, and `ownSet` permits writing it on shared-branch in-place runs):
  - On every other step, snapshot original plan bytes before mutating the plan and restore them on any thrown error or whenever `writeStepRow` returns `written.code !== EXIT.OK` (`EXIT_NO_RECORD`, `EXIT_FOREIGN_PATH`, `EXIT_COMMIT`, `EXIT_SOURCE_TOUCHED`), preserving `writeStepRow`'s `"nothing written, nothing committed"` contract and protecting non-`docs/plans/` `--plan` test fixtures.
  - When `workflow === "plan"` and `step` is `"plan-generate"` or `"plan-apply-review"`: match the step's `plan-v*.md` artifact (rather than assuming `artifacts[0]`) and run `tickPlanGates` (`stage: "plan"`).
  - When `workflow === "build"` and `step === "build-plan-convert"`: run `tickPlanGates` (`stage: "plan"`) on `runPlanPath(file)`. Step 4 asks for the plan review after this step finishes, so on a first build the three Gate 1 confirmation boxes stay `[ ]` here; they tick here only when an earlier run already recorded the owner's review.
  - When `workflow === "build"` and `step` is `"build-plan-tests"`, `"build-plan-tasks"`, `"build-plan-verify"`, `"build-plan-gaps-remediate"`, `"build-plan-verify-holistic"`, `"build-plan-gaps-remediate-holistic"`, `"build-failure-diagnose"`, or `"build-failure-remediate"`: apply `resetBuildGates` to `runPlanPath(file)` whenever open tasks exist or the step is a code/remediation/failed-verify step.
  - When `workflow === "build"` and `step === "build-decision"` and the decision file passed as the first `--artifact` is a plan-review pause (`isPlanReviewHeader` in `open-decision.ts`): run `tickPlanGates` (`stage: "plan"`) on `runPlanPath(file)`, so Gate 1 ticks before the first group when the owner accepted.
  - When `workflow === "build"` and `step === "build-decision"` for any other pause: apply `resetBuildGates` when open tasks exist or `route === "fix"`; when `route === "continue"`, evaluate `stage: "gate3"` (plus `"gate2"` if final challenge completed) with `pendingStep` `{ step, verdict, route }`.
  - When `workflow === "build"` and `step === "build-holistic-gate"`: if `verdict === "FAIL"`, apply `resetBuildGates`; else pass `pendingStep` `{ step: "build-holistic-gate", verdict, failures }` to `tickPlanGates` for `stage: "gate3"` (and `stage: "gate2"` when final `build-challenge` already completed with zero open tasks).
  - When `workflow === "build"` and `step === "build-run-tests"`: if `verdict === "PASS"`, pass `pendingStep` `{ step: "build-run-tests", verdict, failures }` to `tickPlanGates` (`stage: "all"`); if `verdict === "FAIL"`, reset `Automated Tests` and `Gate 4`.
  - When `workflow === "build"` and `step === "build-summary"`: run `tickPlanGates` (`stage: "all"`) on `runPlanPath(file)` so any owner `TEST EXCEPTION` committed at Step 15 Decision Pause updates `Unproven tests` and `Gate 2 — Verified` before the summary commit.

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** File exists (3859 lines).
- In `promoteVerb`, when `workflow === "plan"`, run `tickPlanGates` (`stage: "plan"`) on `final` before stamping `bkit:anchor` and copying to `docs/plans/{YYYYMM}/{FID}-plan.md` (preserving checklist-free plan fixtures byte-for-byte).

#### [MODIFY] `.bkit/core/engine/commands/workflow/challenge.ts`

- **Existence Check:** File exists (1055 lines).
- In `challengeCommand.verbs.merge`: after the `fresh.length > most` overflow guard and `planProblems` validation, when `fixTasks.length > 0`, apply `resetBuildGates` (from `./plan-blocks.js`) to `after` before `writeAtomic`; when `route === "none"` and `{log}/status.jsonl` exists on disk, run `tickPlanGates` (`stage: "gate2"`, `pendingStep: { step: "build-challenge", verdict: "PASS", route: "none" }`) on `--plan` (leaving status-less unit fixtures untouched).

#### [MODIFY] `.bkit/core/engine/commands/workflow/tasks.ts`

- **Existence Check:** File exists (975 lines).
- In `addTakeoverTasks`: apply pure `resetBuildGates` (imported from `./plan-blocks.js`) to `text` before `fs.writeFileSync(planFile, text)` whenever takeover task blocks are added so Gate 2–4 reset immediately on takeover allocation.

#### [NEW] `.bkit/core/engine/commands/workflow/plans-tick.integration.test.ts`

- **Reuse Check:** `Reuse Inventory` row 10 (`End-to-end CLI integration tests across temporary Git checkouts`) — reason (a): no integration test file exists for `bkit plans` or multi-stage plan/build checklist ticking.
- Exercises `tsx .bkit/core/engine/cli.ts` against real temporary Git checkouts across `/bkit-plan` `plan-generate` + `promote`, `/bkit-build` `build-plan-convert`, the plan-review `build-decision` with a recorded owner answer (and un-ticking when that answer stops being `Accept`), `build-holistic-gate`, two-round `challenge merge` reset (verifying Gate 2 stays `[ ]` after Round 1 fixes before Round 2) and final Round 2 `route: "none"` completion, `build-run-tests`, and idempotent `bkit plans tick` re-runs. Within the same two cases, exercise stale-lockfile, missing-version-result, lowered-threshold, and omitted-custom-command negatives against the actual filesystem and CLI. Restore the lowered threshold to its baseline before the no-weakening positive control; supply matching successful results for the other satisfied-condition positive controls.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/cli.md` | Sync the generated `### plans` verb table (`bkit plans tick`) via `pnpm cli:sync` and mirror to `.bkit/cli.md` via `pnpm tsx .bkit/core/engine/cli.ts upgrade`. |
| `docs/capabilities.md` | Refresh generated module symbol and edge counts from the working tree via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` after adding `plan-evidence.ts` and updating `plan-blocks.ts`, `plans.ts`, `tests.ts`, `steps.ts`, `workflows.ts`, `challenge.ts`, and `tasks.ts`. |
| `DETAILS.md` | Sync embedded capability graph counts alongside `docs/capabilities.md` via `bash scripts/graphify/bkit-graphify.sh register`. |
| `docs/decisions.jsonl` | Recorded architecture decision `1140-engine-plan-gate-ticking-via-plans-tick-and-lifecycle-hooks`. |
| `docs/deferrals.jsonl` | Recorded deferrals `1140-workflow-prompt-gate-checklists-stay-read-only`, `1140-plan-manual-verification-boxes-stay-owner-advisory`, `909-build-entry-gate-on-unticked-human-confirmation-boxes`, `1140-tasks-tick-markdown-accepted-tests-gap-parser-fix`, and `1140-graph-refresh-worktree-vs-staged-index-in-bkit-generate`. |

## Rollback Strategy

Code-only — `git revert` sufficient. Reverting the merge commit removes `plan-evidence.ts`, `plan-evidence.test.ts`, and `plans-tick.integration.test.ts` and restores `plan-blocks.ts`, `tests.ts`, `conventions.test.ts`, `plans.ts`, `steps.ts`, `workflows.ts`, `challenge.ts`, `tasks.ts`, `.bkit/core/.bkit/cli.md`, `docs/capabilities.md`, `DETAILS.md`, and `dist/`; any `[x]` checkboxes already written into historical plans remain valid Markdown checkboxes and require no migration.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Pure Checklist Parsers, Acyclic Plan Evidence Helpers, and Stage 1–4 `bkit plans tick` Engine

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add pure plan-checklist section parsers, byte-preserving checkbox rewriting, and `resetBuildGates` in `plan-blocks.ts`
  - **READ:** `parsePlanBlocks` in `.bkit/core/engine/commands/workflow/plan-blocks.ts`: reuse fence tracking and table helpers while preserving `InventoryRow` shape and zero `node:fs` imports
  - **READ:** `.bkit/core/docs/templates/bkit-plan.md`: match headings, case-insensitive `#### [new]`, and `**Label:**` / `**Label** —` checkbox formats across Pre-Flight, Gate 1–4, Mandatory Tasks, Human Confirmation, Security & Privacy, Documentation Consultation, Documentation Updates, Data Schema, and Verification Plan
  - **READ:** `docs/architecture.md`: keep `plan-blocks.ts` pure and free of filesystem or command-module imports
  - **READ:** `docs/testing.md`: unit test conventions for `plan-blocks.test.ts`
  - **UPDATE:** `parsePlanBlocks` in `.bkit/core/engine/commands/workflow/plan-blocks.ts`: add exported `parsePlanChecklists`, `rewritePlanCheckboxes`, `resetBuildGates`, `reuseInventoryDetails`, `documentationConsultation`, `documentationUpdates`, `securityAndPrivacy`, `dataSchemaSections`, and case-insensitive `architectureNewFiles` while ignoring fenced code blocks and excluding `### Manual Verification`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/plan-blocks.test.ts`: add unit tests covering checklist extraction, section and Reuse Inventory detail readers, Manual Verification / code-fence exclusion, byte-preserving CRLF/LF checkbox rewrites, and `resetBuildGates`
  - **DONE WHEN:** `plan-blocks.ts` exports the pure checklist/section readers, `rewritePlanCheckboxes`, and `resetBuildGates` without altering `InventoryRow`, and all 4 new unit tests plus existing `InventoryRow` and zero-`node:fs` checks in `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` pass via `pnpm bkit:test:file .bkit/core/engine/commands/workflow/plan-blocks.test.ts`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` `parses Pre-Flight Gate 1-4 Mandatory Tasks Human Confirmation and Automated Tests checkboxes while excluding Manual Verification and fenced code` fails on the new checklist parser export being absent or returning empty sections
    - `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` `extracts Documentation Consultation Documentation Updates Security and Privacy Data Schema Reuse Inventory details and case-insensitive Architecture NEW headings without altering InventoryRow` fails on section metadata helpers being absent or missing parsed rows
    - `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` `rewrites targeted checkboxes idempotently while preserving surrounding prose and line endings` fails on checkbox updates mutating surrounding prose or failing to flip targeted lines
    - `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` `resets Gate 2 Mandatory Tasks Gate 3 Automated Tests and Gate 4 checkboxes to unticked while leaving Human Confirmation Gate 1 and Manual Verification untouched` fails on `resetBuildGates` being absent or failing to clear Gate 2-4 while preserving Gate 1 and Manual Verification

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Extract acyclic read-only plan and test-evidence helpers into `plan-evidence.ts` and export `exceptionRefusal`
  - **READ:** `runPlanPath` in `.bkit/core/engine/commands/workflow/open-decision.ts`: re-export it; it is already outside `tests.ts`
  - **READ:** `exceptionRefusal` in `.bkit/core/engine/commands/workflow/tests.ts`: inspect `checkPlanText`, `inventoryNewFiles`, `planExistence`, `planCaps`, `readTestFirst`, `RED_PROVEN`, `redEntries`, `lockBaselines`, `touchedTests`, and `exceptionRefusal` (`TEST EXCEPTION`-only and `TEST FIRST` paths)
  - **READ:** `HELPER_SOURCES` in `.bkit/core/engine/commands/conventions.test.ts`: register new workflow helper module and colocated unit test
  - **READ:** `docs/architecture.md`: keep `plan-evidence.ts` free of edges to `steps.ts`, `tests.ts`, `context.ts`, `challenge.ts`, `workflows.ts`, `tasks.ts`, and `plans.ts`
  - **CREATE:** `.bkit/core/engine/commands/workflow/plan-evidence.ts`: acyclic read-only plan structure, existence, red-entry, lock-baseline, `touchedTests`, and `exceptionRefusal` helpers
  - **CREATE:** `.bkit/core/engine/commands/workflow/plan-evidence.test.ts`: unit tests verifying `exceptionRefusal` provenance and cycle-free direct ESM imports
  - **UPDATE:** `exceptionRefusal` in `.bkit/core/engine/commands/workflow/tests.ts`: import and re-export the extracted helpers and `exceptionRefusal` from `./plan-evidence.js`
  - **UPDATE:** `HELPER_SOURCES` in `.bkit/core/engine/commands/conventions.test.ts`: add `commands/workflow/plan-evidence.ts` to `HELPER_SOURCES`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `plan-evidence.ts` exports `checkPlanText`, `inventoryNewFiles`, `planExistence`, `planCaps`, `readTestFirst`, `runPlanPath`, `RED_PROVEN`, `redEntries`, `touchedTests`, and `exceptionRefusal` with zero cyclic command imports, `tests.ts` re-exports them, and `.bkit/core/engine/commands/workflow/plan-evidence.test.ts` plus `.bkit/core/engine/commands/conventions.test.ts` pass via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plan-evidence.test.ts` `validates TEST EXCEPTION git-blame provenance via exceptionRefusal for both TEST EXCEPTION-only and TEST FIRST tasks while refusing uncommitted or step-commit lines` fails on `plan-evidence.ts` or `exceptionRefusal` being absent or accepting uncommitted or step-commit lines
    - `.bkit/core/engine/commands/workflow/plan-evidence.test.ts` `loads plan-evidence and tests modules directly without ESM circular-import initialization errors and preserves checkPlanText planExistence redEntries and touchedTests behavior` fails on `plan-evidence.ts` being absent or throwing a circular-import initialization error

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Implement fail-closed Stage 1 (`Pre-Flight` + `🔒 Gate 1`) verification and the `bkit plans tick` CLI verb in `plans.ts`
  - **READ:** `plansCommand` in `.bkit/core/engine/commands/workflow/plans.ts`: extend existing `plans` command spec, and follow how its `summary` verb collects the run's decision files
  - **READ:** `hasOwnerPlanReview` in `.bkit/core/engine/commands/workflow/open-decision.ts`: the only evidence for the three Gate 1 confirmation boxes; it needs an owner `Accept` that is neither assumed nor rejected, and ignores ticked boxes
  - **READ:** `.bkit/core/engine/commands/workflow/plan-evidence.ts`: reuse `checkPlanText`, `inventoryNewFiles`, and `planExistence` without importing `tests.ts`
  - **READ:** `readPlanRows` in `.bkit/core/engine/commands/workflow/ledgers.ts`: verify `**Ledger rows:**` keys in `docs/decisions.jsonl` and `docs/deferrals.jsonl`
  - **READ:** `LOCKFILE_REGENERATE` in `.bkit/core/engine/shared/package-manager.ts`: identify ecosystem commands without treating lockfile existence or regeneration as proof of manifest synchronization
  - **READ:** `installCommand` in `.bkit/core/engine/shared/package-manager.ts`: identify the existing frozen-lockfile install contract
  - **READ:** `renderRegion` in `.bkit/core/engine/tools/cli-doc.ts`: conform `plans tick` flags and camelCase output keys to CLI doc and `conventions.test.ts` rules
  - **READ:** `docs/security.md`: validate CLI paths and avoid shell interpolation
  - **READ:** `docs/data-schema.md`: read existing result provenance and `docs/decisions.jsonl`, `docs/deferrals.jsonl`, and `docs/knowledge.jsonl` contracts without introducing a new persistent format
  - **READ:** `docs/technology.md`: require actual manifest/lock synchronization and dependency/toolchain version evidence
  - **READ:** `docs/testing.md`: require executed checks that prove the named condition and preserve Unit/Integration tier boundaries
  - **UPDATE:** `plansCommand` in `.bkit/core/engine/commands/workflow/plans.ts`: implement Stage 1 Core + Conditional trigger/satisfaction checks with per-condition revision-bound proof, actual package synchronization and version-check results, fail-closed handling of missing/unrelated/stale/unsupported results, the three Gate 1 confirmation boxes ticked from `hasOwnerPlanReview` (and reset when it returns false) without ever modifying `👤 ⚠️` boxes or reading them as evidence, non-vacuous `Prerequisite Plans` path matching, byte-identical no-op on checklist-free plans, `EXIT.USAGE` validation, and `bkit plans tick --plan=<path> [--stage=all|plan|gate2|gate3|gate4] [--file=<status.jsonl>]`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: sync `bkit plans tick` documentation via `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/plans.test.ts`: add `--stage=plan` and CLI usage-error unit tests for Stage 1 verification, human box protection, the recorded owner review and its withdrawal (fixtures write a `PLAN_REVIEW` decision file with its `decision-counts` and `decision-answer` rows, as `open-decision.test.ts` does), Conditional applicability skipping vs blocking, fail-closed `PENDING` / bare `Prerequisite Plans` checks, and idempotency; extend the existing fail-closed case with an added dependency missing from the lockfile, a complete consultation table without version results, and missing/stale/unrelated proof for other checklist mappings
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `bkit plans tick --stage=plan` verifies and ticks Core, applicable Conditional, and Gate 1 boxes fail-closed (exiting `2` on missing `--plan` or invalid `--stage`), `.bkit/core/.bkit/cli.md` passes `cli-doc.test.ts`, `conventions.test.ts` passes, and all 4 Stage 1 unit tests in `.bkit/core/engine/commands/workflow/plans.test.ts` pass, including stale-lockfile and missing-version-result fixtures that keep the affected boxes and Gate 1 pending
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `ticks verified Core and applicable Conditional Pre-Flight and non-human Gate 1 boxes with --stage=plan without ever ticking human confirmation boxes or Gate 1 Verified without a recorded owner review` fails on `plans tick` being absent, ticking human-owned boxes, or ticking the Gate 1 confirmation boxes from hand-ticked human boxes or an assumed answer
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `skips non-applicable Conditional items without blocking Gate 1 Verified once the owner review is recorded and resets the Gate 1 confirmation boxes and Verified when that review stops holding` fails on non-applicable Conditional items blocking Gate 1, a recorded owner `Accept` leaving the confirmation boxes unticked, or a newer owner answer other than `Accept` leaving Gate 1 Verified ticked
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `fails closed on PENDING placeholders missing Reuse Inventory NEW reasons bare or unfinished Prerequisite Plans stale lockfiles or missing version results and stays a byte-identical no-op on rerun or checklist-free plans` fails on incomplete or bare prerequisites being ticked, a declared dependency absent from an existing lockfile passing Package Management, a complete consultation table passing Dependency Versions without an actual version check, another item ticking on missing/stale/unrelated proof, or a second run rewriting the file
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `exits 2 with EXIT.USAGE and writes nothing when --plan is missing on disk or --stage is unknown` fails on `plans tick` returning exit 0 or mutating files on invalid flags

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Implement fail-closed Stage 2–4 (`🔒 Gate 2`, `Mandatory Tasks` & `🔒 Gate 3`, `Automated Tests` & `🔒 Gate 4`) verification in `plans.ts`
  - **READ:** `.bkit/core/engine/commands/workflow/plan-evidence.ts`: reuse `RED_PROVEN`, `redEntries`, `touchedTests`, and `exceptionRefusal`
  - **READ:** `disabledTestsIn` in `.bkit/core/engine/commands/workflow/branches.ts`: reuse working-tree disabled-test and removed-assertion diff inspection (composing skip markers in two pieces per `slop-gate-suppression-flags-skip-literals-in-test-fixtures` and committing base test files first per `scan-diff-removal-case-diffs-a-commit-not-the-branch`)
  - **READ:** `resumePoint` in `.bkit/core/engine/commands/workflow/step-table.ts`: reuse `challengeDone` multi-round completion rules
  - **READ:** `grantCount` in `.bkit/core/engine/commands/workflow/status.ts`: account for owner challenge grants alongside `readBkitConfig` (`build.challenge.maxAttempts`)
  - **READ:** `readBkitConfig` in `.bkit/core/engine/shared/settings.ts`: read `build.challenge.maxAttempts`
  - **READ:** `readProjectIndex` in `.bkit/core/engine/install/project-docs.ts`: check concrete `.agents/docs.md` `Doc` entries while skipping globs, `{...}` placeholders, `Scope` prose, and gitignored files
  - **READ:** `docs/observability.md`: verify Gate 3 observability and `[bkit-plans]` diagnostic rules
  - **READ:** `docs/testing.md`: require actual execution and boundary signals for each claimed check, including coverage-policy preservation
  - **READ:** `docs/data-schema.md`: bind existing `test-run` scope/results to `tested` inputs and validate available `localEvidence`
  - **READ:** `docs/security.md`: validate referenced result paths and never execute commands copied from plan prose
  - **READ:** `docs/architecture.md`: evaluate consumer checks through existing declared-script evidence within current command boundaries
  - **UPDATE:** `plansCommand` in `.bkit/core/engine/commands/workflow/plans.ts`: implement fail-closed `gate2`, `gate3` (`Mandatory Tasks` + `Gate 3`), and per-item `gate4` (`Verification Plan → Automated Tests` + `Gate 4` while never touching `Manual Verification`) evaluators with `pendingStep` in-flight completion support and multi-round `Build Challenge` gating; require exact-condition revision-bound proof, a specific no-weakened-gates review/policy result beyond `disabledTestsIn`, and proven execution of every command required by each Automated Tests item
  - **UPDATE:** `.bkit/core/engine/commands/workflow/plans.test.ts`: add unit tests covering Gate 2 evidence and Round-1-pending-Round-2 fail-closed gating, `No gate weakened` working-tree diff fixtures (composed skip markers, base-committed removed assertions, and a lowered coverage threshold with a passing holistic gate and no disabled test), Gate 3 `readProjectIndex` concrete doc checks (ignoring `.agents/docs.md` globs/placeholders/gitignored files), and Gate 4 `build-run-tests` checks with a passing suite that omits a custom command, missing/stale/unrelated results, `Manual Verification` preservation, and stale-tick resets; retain all four existing test cases
  - **DEPENDS ON:** 2, 3
  - **DONE WHEN:** `tickPlanGates` enforces fail-closed Stage 2–4 verification and resets across multi-round challenges and real `.agents/docs.md` tables, and all 8 Stage 1–4 unit tests in `.bkit/core/engine/commands/workflow/plans.test.ts` pass via `pnpm bkit:test:file .bkit/core/engine/commands/workflow/plans.test.ts`, including lowered-threshold and omitted-custom-command fixtures that leave the affected item and gate pending until matching proof exists
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `ticks Gate 2 boxes only after final challenge completion or clean route none with proven reds or human TEST EXCEPTION and fails closed between Challenge Round 1 fixes and Round 2` fails on Gate 2 ticking prematurely before Round 2 or remaining unticked after final proven completion
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `fails closed on Gate 2 No gate weakened when working-tree diff adds composed skip markers removes committed assertions or lowers coverage thresholds without matching policy proof` fails on `No gate weakened` or `Gate 2 — Verified` ticking when working-tree test diffs disable tests or drop assertions, or a lowered coverage threshold passes a holistic gate without disabling any test and without a revision-matched no-weakening review/policy result
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `ticks Mandatory Tasks and Gate 3 boxes with concrete readProjectIndex docs while ignoring glob placeholder and gitignored .agents/docs.md rows and fails closed on unapplied doc updates` fails on Gate 3 failing on `.agents/docs.md` glob rows or ticking when listed docs were not updated
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `ticks Automated Tests and Gate 4 Verified only with per-item execution proof after build-run-tests passes while leaving Manual Verification unticked and resetting stale Gate 2-4 boxes` fails on Gate 4 ticking before `build-run-tests` passes, an omitted custom command ticking after a passing gate, unrelated or stale results proving an item, modifying Manual Verification boxes, or leaving stale Gate 2-4 boxes ticked

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Workflow Lifecycle Hooks, Challenge & Takeover Resets, End-to-End Integration, and Build Outputs

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Wire Stage 1–4 ticking, resets, and rollback-safe plan writes into `workflows.ts` and `steps.ts`
  - **READ:** `promoteVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: inspect canonical plan promotion path and checklist-free fixture invariants (`workflows.test.ts`)
  - **READ:** `stepsCommand` in `.bkit/core/engine/commands/workflow/steps.ts`: inspect `finish`, its existing `planTick` write and rollback, `writeStepRow` rollback/atomicity (`EXIT_NO_RECORD`, `EXIT_FOREIGN_PATH`, `EXIT_COMMIT`), `ownSet`, and `DOCS_ONLY` containment
  - **READ:** `preparePlanTick` in `.bkit/core/engine/commands/workflow/tasks.ts`: the task ticking that `finish` already runs on the two verify steps; compose with its `originalText` and `nextText`
  - **READ:** `isPlanReviewHeader` in `.bkit/core/engine/commands/workflow/open-decision.ts`: recognise the `build-decision` that settles the plan-review pause
  - **UPDATE:** `promoteVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: invoke `tickPlanGates` (`stage: "plan"`) on `final` before stamping and copying canonical plans while leaving checklist-free plans byte-identical
  - **UPDATE:** `stepsCommand` in `.bkit/core/engine/commands/workflow/steps.ts`: invoke `tickPlanGates` / `resetBuildGates` before `writeStepRow` on `plan-generate`, `plan-apply-review` (matching `plan-v*.md`), `build-plan-convert`, `build-decision`, `build-holistic-gate`, `build-run-tests`, `build-summary`, and build execute/verify/remediate steps with `pendingStep` context, `top` + `docs/plans/` + `ownSet` guards, `--commit=none` skip for gate boxes, and one plan write with one byte restore when `writeStepRow` fails, composed with the existing `planTick` on the two verify steps
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: add unit test for `promote --workflow=plan` Stage 1 ticking and checklist-free no-op preservation
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: add unit tests covering `plan-generate`/`plan-apply-review` ticking, `build-plan-convert` / plan-review `build-decision` / `build-holistic-gate` / `build-run-tests` / `build-summary` ticking with in-flight `pendingStep`, and build resets that keep the task ticks of the same `build-plan-verify` finish, `--commit=none` skips, and `writeStepRow` failure rollback; successful fixtures supply matching per-condition results, since a pending step verdict alone never proves a checkbox
  - **DEPENDS ON:** 1, 3, 4
  - **DONE WHEN:** `workflows.test.ts` and `steps.test.ts` pass all existing and 4 new lifecycle tests via `pnpm bkit:test:file` with zero regressions on checklist-free or `--commit=none` fixtures
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `promote --workflow=plan ticks verified Pre-Flight and non-human Gate 1 boxes on the canonical plan while keeping human boxes unticked and leaving checklist-free plans byte-identical` fails on `workflows promote` leaving verified Pre-Flight or non-human Gate 1 boxes unticked
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish ticks Pre-Flight and non-human Gate 1 boxes on plan-generate and plan-apply-review plan-v artifacts` fails on `steps finish` committing unticked `plan-v*.md` drafts during `/bkit-plan`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish ticks Gate 1 on build-plan-convert or the plan-review build-decision once the owner review is recorded Gate 3 on passing build-holistic-gate and Gate 2 plus Gate 4 across build-holistic-gate build-run-tests and build-summary` fails on `steps finish` leaving Gate 1-4 unticked on passing in-flight steps
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish resets Gate 2-4 on build remediation or failed holistic gate skips commit=none or out-of-scope plan paths and restores plan bytes when writeStepRow fails` fails on `steps finish` leaving stale Gate 2-4 ticks after remediation, losing a task tick made by the same `build-plan-verify` finish, or leaving mutated plan bytes on disk after a refused commit

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Wire `challenge merge` Gate 2 ticking and `challenge.ts` / `tasks.ts` Gate 2–4 resets, refresh working-tree capability graph, and rebuild `dist/` and mirrors
  - **READ:** `challengeCommand` in `.bkit/core/engine/commands/workflow/challenge.ts`: inspect `merge` overflow guard (`fresh.length > most`), `fixTasks`, `route === "none"`, and status-less fixture expectations (`challenge.test.ts` "LOW finding becomes a deferral row")
  - **READ:** `addTakeoverTasks` in `.bkit/core/engine/commands/workflow/tasks.ts`: inspect takeover plan write path
  - **READ:** `docs/technology.md`: keep `dist/` and installed mirrors in sync without touching workflow/prompt ceilings
  - **READ:** `docs/deployments.md`: preserve commit, capability-graph, and pre-push gate invariants
  - **UPDATE:** `challengeCommand` in `.bkit/core/engine/commands/workflow/challenge.ts`: invoke `resetBuildGates` (from `./plan-blocks.js`) when `fixTasks.length > 0` after the overflow and `planProblems` guards, and invoke `tickPlanGates` (`stage: "gate2"`, `pendingStep: { step: "build-challenge", verdict: "PASS", route: "none" }`) when `route === "none"` and `{log}/status.jsonl` exists on disk
  - **UPDATE:** `addTakeoverTasks` in `.bkit/core/engine/commands/workflow/tasks.ts`: invoke pure `resetBuildGates` (from `./plan-blocks.js`) when writing takeover task blocks
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.test.ts`: add unit tests covering `route: "none"` Gate 2 ticking with `status.jsonl` and specific revision-bound no-weakening proof (preserving status-less fixtures) and `fixTasks` Gate 2–4 resets after the overflow guard
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tasks.test.ts`: add unit test covering `addTakeoverTasks` Gate 2–4 resets
  - **UPDATE:** `docs/capabilities.md`: refresh working-tree capability graph via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check`, rebuild `dist/` via `pnpm build`, verify `node dist/cli.js help`, and sync mirrors via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `DETAILS.md`: sync embedded capability graph summary via `bash scripts/graphify/bkit-graphify.sh register`
  - **DEPENDS ON:** 1, 4, 5
  - **DONE WHEN:** `challenge.test.ts` and `tasks.test.ts` pass all existing and 3 new unit tests, `pnpm bkit:text:ceiling check` exits `0` with zero workflow/prompt word delta, `pnpm bkit:graph:check` passes, and `pnpm build && node dist/cli.js help && node dist/cli.js check` exit `0` with `0` startup errors and `0` drift writes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `challenge merge ticks Gate 2 when route is none with status.jsonl after holistic pass and preserves status-less plans untouched` fails on `challenge merge` leaving Gate 2 unticked when `status.jsonl` proves holistic pass or mutating status-less plans
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `challenge merge resets Gate 2-4 boxes when fixTasks are added or reopened after the overflow guard without mutating overflow pauses` fails on `challenge merge` leaving Gate 2-4 ticked when `fixTasks` reopen work or mutating `--plan` on overflow pause
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `addTakeoverTasks resets Gate 2 Mandatory Tasks Gate 3 Automated Tests and Gate 4 checkboxes when allocating a takeover task` fails on `addTakeoverTasks` writing new open takeover tasks while leaving Gate 2-4 checkboxes ticked

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Add end-to-end CLI integration tests for multi-stage plan and build gate ticking in `plans-tick.integration.test.ts`
  - **READ:** `plansCommand` in `.bkit/core/engine/commands/workflow/plans.ts`: exercise CLI flags, exit codes, and lifecycle hooks through `cli.ts`
  - **READ:** `docs/testing.md`: integration tier isolation in temporary Git consumer checkouts
  - **CREATE:** `.bkit/core/engine/commands/workflow/plans-tick.integration.test.ts`: two end-to-end CLI integration cases running `cli.ts` subprocesses against temporary Git consumer repositories; extend their scenarios with the four negative fixtures without adding test cases or files. The package case invokes an actual offline frozen-lockfile check against the temporary manifest/lock pair. The custom automated command writes a unique filesystem marker so the test proves whether it executed; assert marker absence plus pending checkbox after the unrelated passing gate, then marker presence and matching result before ticking. Restore a lowered threshold to its baseline before recording a passing no-weakening result. Inspect actual plan bytes and revision-bound results at each transition; do not mock away Git, filesystem, or CLI boundaries.
  - **DEPENDS ON:** 5, 6
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/plans-tick.integration.test.ts` exists and both integration tests pass via `pnpm bkit:test:file .bkit/core/engine/commands/workflow/plans-tick.integration.test.ts`, including actual-boundary assertions for stale lockfiles, missing version results, lowered coverage thresholds, omitted custom commands, and matching-result positive controls
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans-tick.integration.test.ts` `plan-generate promote build-plan-convert and the plan-review build-decision tick Pre-Flight and Gate 1 fail-closed around the recorded owner review un-ticking Conditional applicability stale lockfiles and missing version results` fails on CLI subprocess runs failing to tick verified boxes, failing to untick Gate 1 when the owner's newest answer is no longer `Accept`, prematurely ticking `Gate 1 — Verified` before the owner's review is recorded, or ticking Package Management/Dependency Versions after an actual frozen-lockfile rejection or without version-check results
    - `.bkit/core/engine/commands/workflow/plans-tick.integration.test.ts` `build holistic verify two-round challenge reset and final completion build-run-tests and rerun idempotently tick Gate 2-4 only with matching policy and custom-command proof while leaving Manual Verification unticked` fails on Challenge Round 1 fixes prematurely ticking Gate 2 before Round 2, challenge re-entry leaving Gate 3 ticked, Gate 2 ticking after a lowered coverage threshold with no disabled test and no policy proof, an omitted custom command ticking without its filesystem marker/result after a passing gate, or Step 12 / rerun failing to leave Gate 2-4 ticked and Manual Verification unticked when every required result matches

<!-- bkit:task 7 end -->

<!-- bkit:group 2 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Plan & Ledger Validation:** `pnpm tsx .bkit/core/engine/cli.ts tests plan-check --plan=docs/plans/202612/1140-plans-verify-tick-plan.md --existence=refuse --ledger-rows --log=tmp/1140-plan-check.md` passes.
- [ ] **Unit & Convention Suites (`.bkit/core/engine/commands/workflow/{plan-blocks,plan-evidence,plans,workflows,steps,challenge,tasks}.test.ts`, `.bkit/core/engine/commands/conventions.test.ts`, `.bkit/core/engine/tools/cli-doc.test.ts`, and `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`):** run each file via `pnpm bkit:test:file` to verify checklist parsing, acyclic `plan-evidence.ts` imports and `exceptionRefusal` provenance, fail-closed Stage 1–4 ticking, challenge/takeover resets, CLI conventions, CLI doc parity, and zero workflow/prompt word delta.
- [ ] **Integration Suite (`.bkit/core/engine/commands/workflow/plans-tick.integration.test.ts`):** run via `pnpm bkit:test:file .bkit/core/engine/commands/workflow/plans-tick.integration.test.ts` to verify real CLI subprocess execution across temporary Git consumer checkouts.
- [ ] **Build Configuration, CLI Startup & Drift Checks:** `tsconfig.json` excludes `*.test.ts` and `*.integration.test.ts` from `dist/`; `pnpm cli:sync`, `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check`, `pnpm bkit:text:ceiling check`, `pnpm build`, `node dist/cli.js help`, `pnpm tsx .bkit/core/engine/cli.ts upgrade`, `pnpm bkit:check:dist`, and `node dist/cli.js check` pass cleanly.
- [ ] **Full Local Gate Suite:** the deepest declared `bkit:gate:*` script (`pnpm bkit:gate:static-unit-integration`) and `bkit check` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1 (Dogfood `bkit plans tick` on a scratch consumer):** After `pnpm build`, initialize a scratch consumer repo in `tmp/`, copy a sample plan from `docs/templates/bkit-plan.md`, run `node dist/cli.js plans tick --plan=<sample-plan.md> --stage=plan`, and confirm Core Pre-Flight and non-human Gate 1 boxes tick `[x]`, `👤 ✅ Human Confirmation` and `Gate 1 — Verified` stay `[ ]`, and a second run leaves the file unchanged with exit `0`.
- [ ] **Step 2 (Dogfood the recorded owner review to Gate 1 Verified):** Tick `[x]` on the three `👤 ✅ Human Confirmation` boxes in the scratch plan, re-run `node dist/cli.js plans tick --plan=<sample-plan.md> --stage=plan --file=<status.jsonl>`, and confirm Gate 1's confirmation boxes stay `[ ]`. Then record an owner `Accept` on a `PLAN_REVIEW` decision file beside that `status.jsonl` (`node dist/cli.js decisions apply --by=owner --file=<decision file> --answer=Q1=A`), run the same command again, and confirm the three Gate 1 confirmation boxes and `Gate 1 — Verified` tick `[x]` while `Manual Verification` stays `[ ]`.
