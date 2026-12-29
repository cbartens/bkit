# Plan and Design Reviews on Shared Findings Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

This plan covers **Suggested Plan P-2** (**WS-7**, **WS-8**, **WS-9**, **WS-11**) from `docs/plans/202612/883-validate-findings-make-design.md` for `#1238`.

- **Workstreams covered:** WS-7 (plan and design review engine integration), WS-8 (plan and design review and update prompts), WS-9 (plan and design workflows), WS-11 (plan and design docs, indexes, ceilings and release checks).
- **Workstream dependencies:** Prerequisite **P-1** (WS-1, WS-2, WS-3, WS-4, WS-5, WS-6, WS-10 — shared findings leaf module `review-findings.ts`, `bkit review open`/`check` verbs, `finding-check` status rows, build challenge integration) is already landed on `origin/dev` (`620a97b7f`, `#1237`).
- **Scope note:** Parent design sections belonging to P-1 are context only, not backlog for this plan. Per the 15 December 2026 issue comment, verification also checks that a quieter second review is justified by confirming a real omission is covered while an intentional exclusion is preserved, with zero dropped valid findings or unnecessary scope expansions.

**Related Issues:**

- #883 — Validate findings and make review converge (open) — https://github.com/cbartens/bkit/issues/883
- #1156 — Update step: engine judges whether each review finding was applied (open) — https://github.com/cbartens/bkit/issues/1156
- #785 — Review findings: add a confidence level next to severity (open) — https://github.com/cbartens/bkit/issues/785
- #1177 — Build challenge: judge each finding against the plan's goal (closed) — https://github.com/cbartens/bkit/issues/1177
- #1196 — Friction report: 26 entries from bkit 6.3.0 (open) — https://github.com/cbartens/bkit/issues/1196
- #1164 — Feature: one-time owner passes for confirm-only actions in workflows (open) — https://github.com/cbartens/bkit/issues/1164
- #1094 — Manage: v6.4 milestone (open) — https://github.com/cbartens/bkit/issues/1094
- #1092 — Manage: Future Releases milestone (open) — https://github.com/cbartens/bkit/issues/1092

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

Three review steps report findings in one shared format: the build challenge, plan review (with its scope check) and design review. For each finding the next step and the owner see what it is, its severity, how sure the reviewer is and on what basis, the evidence, and whether it is confirmed, rejected with a reason, or still needs checking. When a serious finding rests only on a guess, the orchestrator tries to reproduce it before a fix is planned; a build challenge re-review looks at the code changed since round 1 plus the findings still open, so rounds end, and a check that never ran never counts as a pass.

### Success Criteria

1. The build challenge, plan review (both reviewers and the scope check) and design review write findings with severity, confidence, evidence and location, and the engine gives each finding a stable id and its status; build challenge findings keep the in-goal mark of #1177. Reports written before the change still read, with a missing confidence counted as unmarked.
2. No distinct finding is lost when reports are merged, when a Decision Pause accepts a finding, or when plan review round 2 overwrites its round-1 files; every finding still open carries over to the next round.
3. Before a fix is planned, the orchestrator checks each High or Critical finding (plan and design: each `CRITICAL` item) whose reviewer only suspects it, running a reproducing test or command first. A disproved finding is not built and its reason is kept where the owner sees it; one still unsettled after the last challenge round stops the run, attended or headless, once the safe routine checks finish, and the run goes on only when a human grants more rounds (Q2, D34).
4. A build challenge round 2 reviews the code changed since round 1 plus the open findings, widens to the file of any earlier finding whose evidence a later change touched, and marks each finding new or came back; that split is printed for #1192.
5. A missing report, a finding never checked, or a spent round budget never yields a PASS.

### Process Sketch

- **WHEN** plan reviewers (`@bkit-plan-review-1`, `@bkit-plan-review-2`, `@bkit-plan-scope-check`) or design reviewers (`@bkit-design-review-1`, `@bkit-design-review-2`) finish a review **→ THEN** `bkit steps finish` parses `## CRITICAL` and `## OPTIONAL` list items, assigns stable `P`/`D` ids, writes a `reviewFindings` snapshot on the `step-done` row, and prints `unmarkedConfidence`.
- **IF** a plan or design review writes a `###` finding heading or an out-of-set `**Confidence:**` value **→ THEN** `bkit steps finish` refuses it through the existing report-repair path naming the list-item shape.
- **WHEN** a round-1 plan or design `## CRITICAL` finding is marked `possible` **→ THEN** the orchestrator checks it before the update step (in design, recording any `@bkit-design-spike` result via `bkit review check` with `design-spike.md` first), runs a timed read-only command or `bkit:test:file`, pauses if the check risks harm, and records `confirmed`, `rejected` (with reason and evidence) or `unsettled`.
- **WHEN** `bkit review open --artifact` writes the open-findings artifact **→ THEN** `@bkit-plan-update` and `@bkit-design-update` skip each `rejected` finding while recording its reason in the updated document, apply open/confirmed/unsettled findings, and list unsettled `CRITICAL` items for Gate 1 or `Risks & Open Questions`.
- **WHEN** plan review round 2 runs after a round-1 `FAIL` **→ THEN** round 1's `reviewFindings` survive the overwritten report files in `status.jsonl`, round-2 reviewers read `plan-review-open.md` alongside the whole updated plan (no git diff scope) and cite `**Prior:**`, and a round-2 `FAIL` goes straight to the Failure Path without a check.
- **WHEN** `workflows summary` or `status route` reads a `plan-review` or `design-review` row **→ THEN** `reviewVerdict` floors any missing report (`reviewFindings: null`), unchecked `possible` `CRITICAL`, or unsettled `CRITICAL` below `PASS` without upgrading an addressable `CONCERNS` review into a spurious round-2 `FAIL` loop.

### Concrete Example

**Setup:** The owner runs `/bkit-plan #1238` in a repository with P-1 installed. `plan-v1-draft.md` contains one real omission (a missing index update task) and one intentional exclusion documented in `Out of Scope`.

**Steps:**

1. Step 5 round 1 launches `@bkit-plan-review-1`, `@bkit-plan-review-2`, and `@bkit-plan-scope-check` in parallel → `plan-review-1.md` logs a `## CRITICAL` list item `**(plan edit)** Missing index update task.` with `**Confidence:** likely`, `**Evidence:** .bkit/core/.bkit/prompts.md:355`, and `plan-review-2.md` logs a `## CRITICAL` list item `**(plan edit)** Suspected broken caller on excluded surface.` with `**Confidence:** possible`, `**Evidence:** suspected caller`.
2. Step 5 runs `bkit steps finish --step=plan-review` → parses both reports, keeps distinct titles despite the shared `**(plan edit)**` bold lead, assigns `P1-1` and `P1-2`, writes `reviewFindings` to `status.jsonl`, and emits `unmarkedConfidence: 0`.
3. Step 5 runs `bkit review open --step=plan-review --round=1 --file="{STATUS}" --artifact=".../plan-review-open.md"` → emits `P1-2` in `needsValidation`. The orchestrator runs a read-only `git grep` proving the excluded surface has no broken caller, records `bkit review check --step=plan-review --round=1 --attempt=1 --id=P1-2 --key="..." --result=rejected --basis=read --why="No caller exists; exclusion is intentional" --evidence-file="..."`, and refreshes `plan-review-open.md`.
4. Step 6 invokes `@bkit-plan-update` reading `plan-review-open.md` → applies `P1-1` (adds the missing index update task), skips `P1-2` and records its rejection reason in the plan without expanding scope, and keeps the intentional exclusion intact.
5. If round 1 had verdict `FAIL` and round 2 runs, `bkit review open --step=plan-review --round=1 --artifact=".../plan-review-open.md"` feeds round 1's surviving `reviewFindings` to round-2 reviewers without generating a git diff, round 2 overwrites `plan-review-1.md`, and `steps finish` still matches cited `**Prior:**` ids against round 1's snapshot in `status.jsonl`.

**Outcome:** The revised plan covers the real omission (`P1-1`), preserves the intentional exclusion (`P1-2` skipped with reason logged), retains round-1 findings in `status.jsonl` across round-2 overwrites, and never produces a `PASS` if any report is missing or any `possible` `CRITICAL` went unchecked.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Two reviewers report different problems on the same line: both survive the merge (the merge already keys on location, severity and title), and accepting one of them at a Decision Pause no longer drops the other. | Both findings survive the merge under distinct keys (already guaranteed in P-1 for build challenge; plan and design merge also keys on location, severity and title). |
| A finding fixed in round 1 is raised again in round 2: it counts as came back only when the reviewer cites its id or it has the same location, severity and title; a match on file and title alone is printed apart and never feeds #1192. | `matchRoundFindings` marks `cited` and `key` as came back and `text` separately as `matchedByText`. |
| A design review writes its findings as `###` headings instead of list items: the report goes back once through report repair, with the item shape named, before any finding gets an id. | `steps finish` refuses the report via `bodyProblem` with `EXIT_INVALID` and `reask`, naming the list-item shape before writing `reviewFindings`. |
| A change after round 1 touches a file that an earlier check's evidence relied on: that finding goes back to needs-validation and its file joins round 2's scope. | `checkStaleEvidence` marks the finding stale so its status returns to `needs-validation` (and build challenge widens round-2 scope). |
| Running the reproduction could itself cause the suspected harm: the run pauses for the owner before the check runs. | In-session plan/design orchestrators pause with `owner-pause` / `owner-answer` (`Run check` / `Skip check` / `Stop`); headless records `unsettled` so Gate 1 or `Risks & Open Questions` asks the owner. |
| A report has no confidence field (written before the change, or a reviewer forgot it): the finding reads as `likely`, is acted on as today and counted as unmarked. | `parseSectionFindings` defaults absent confidence to `likely` (`confidenceMarked: false`), counts `unmarkedConfidence`, emits a `[bkit-review]` warning and writes a best-effort friction row when all findings omit it. |
| Reviewers disagree on a Critical finding: a pair that differs only in severity stays two findings, is printed as a severity pair, and one check settles both; the merge keeps the stronger confidence; only check evidence or the owner closes it, never a majority. | Plan and design merge keeps stronger confidence for identical keys and preserves distinct severity pairs (`CRITICAL` vs `OPTIONAL`) settled by one check. |
| The round limit is reached while a High finding is still unsettled: its fix is built as the owner's severity rule requires, the safe routine checks finish, and the run stops with the finding, the results and what is still unknown, attended or headless. It goes on only when a human grants more challenge rounds; nothing is accepted as assumed (D34). | Enforced in P-1 for build challenge; in plan and design, unsettled `CRITICAL` items are applied and listed at Gate 1 or `Risks & Open Questions` (D20). |
| The planned test for an unsettled finding goes red before the fix: the finding becomes confirmed without another check. | Enforced in `deriveFindingStatuses` (P-1) for build challenge; plan and design have no planned-test red step. |
| Multiple plan or design findings share a tagged bold lead such as `**(plan edit)**` or `**Task 9:**`. | Title extraction takes the bold lead plus the next sentence (or first sentence with no bold lead), so distinct items keep distinct titles and keys (D25). |
| A plan or design finding omits `**Location:**`, or writes `**Confidence:**` / `**Evidence:**` / `**Prior:**` on the item's first line. | Absent `Location` builds `key` from severity and normalized title alone; first-line fields are stripped before title extraction, and indented sub-line fields win over first-line fields (D35). |
| Plan review round 1 ends with header `Verdict: CONCERNS` and a checked `unsettled` `CRITICAL` finding. | `status route --step=plan-review` keeps `CONCERNS` (never upgrades addressable `CONCERNS` to `FAIL` to trigger a spurious round-2 loop), while `workflows summary` floors any raw `PASS` below `PASS` and surfaces the unsettled item for Gate 1. |
| Plan review round 2 runs `bkit review open --step=plan-review --round=2 --artifact=...` in a repository with or without code changes. | `bkit review open` writes open, unsettled, and rejected findings without running `tryWriteDiffArtifact` or `defaultRange` (plan round 2 re-reads the whole updated plan, D12). |
| Design review sets `Spike: true` for a `possible` `CRITICAL` claim that needs code run. | Step 7 runs `@bkit-design-spike`, then records the spike's result via `bkit review check --step=design-review` citing `design-spike.md`; Step 8 checks only remaining unchecked `possible` `CRITICAL` items (D33). |
| Plan review round 2 returns `Verdict: FAIL`. | Step 5 routes directly to **Failure Path** without running a finding check (a check never lifts a reviewer's `FAIL`, D32). |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Parses plan and design `## CRITICAL` and `## OPTIONAL` list items with tagged bold leads (`**(plan edit)**`, `**Task 9:**`), optional `Location`, and first-line or indented sub-line `Confidence`/`Evidence`/`Prior` (sub-line wins, key invariant to placement) | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 1 |
| Refuses a `###` heading or out-of-set `Confidence` under `## CRITICAL` or `## OPTIONAL` with an error naming the list-item shape | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 1 |
| Defaults missing `Confidence` to unmarked `likely` (`confidenceMarked: false`) and emits the `[bkit-review]` warning when every finding in a section report omits it | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 1 |
| Merges section findings keeping stronger confidence for same key, preserves `CRITICAL`/`OPTIONAL` severity pairs, assigns `P`/`D` ids, and preserves cited `Prior` ids across rounds | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 1 |
| Floors plan and design `reviewVerdict` below `PASS` on missing report, unchecked `possible` `CRITICAL`, or unsettled `CRITICAL` without upgrading an addressable `CONCERNS` verdict to `FAIL` | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 1 |
| `steps finish --step=plan-review` validates section items, writes `reviewFindings` with `P1-*` ids, preserves `Failures` count checking, and emits `unmarkedConfidence` | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 2 |
| `steps finish --step=plan-review` round 2 preserves round-1 `reviewFindings` in `status.jsonl` after report files are overwritten and records round-2 `match` (`cited`/`key`/`text`/`new`) | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 2 |
| `steps finish --step=design-review` writes `reviewFindings` with `D1-*` ids without requiring a `Failures` header count rule | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 2 |
| `steps finish` refuses plan or design reports containing a `###` heading under `## CRITICAL`/`## OPTIONAL` or an out-of-set `Confidence` via `EXIT_INVALID` and `reask` naming the list-item shape | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 2 |
| `bkit review open --step=plan-review --round=2 --artifact=...` omits git diff generation and renders open, unsettled, and `## Rejected Findings` (with reasons) cleanly | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 3 |
| `bkit review open --step=design-review` handles findings with omitted `location` (no empty backticks) and exposes `needsValidation` and `rejected` arrays | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 3 |
| `bkit review check` validates and appends `finding-check` rows against `plan-review` (`P1-*`) and `design-review` (`D1-*`) `reviewFindings` snapshots including `attempt`-derived rounds | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 3 |
| End-to-end CLI flow: `steps finish` round 1 → `review check` → overwrite plan review reports → `steps finish` round 2 → `review open --artifact` preserves round-1 findings and rejected reasons on disk | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| End-to-end CLI flow: `steps finish --step=design-review` → `review check` citing `design-spike.md` → `review open --artifact` renders rejected finding and reason for `bkit-design-update` | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| `buildSummary` for `plan` never reads `PASS` when `plan-review` has `reviewFindings: null` or an unchecked `possible` `CRITICAL`, even after a passing `plan-apply-review` | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 4 |
| `buildSummary` for `design` keeps `CONCERNS` when an unsettled `CRITICAL` finding was applied for `Risks & Open Questions` | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 4 |
| `buildSummary` for `plan` reads `PASS` when a `possible` `CRITICAL` finding was `rejected` by `finding-check` and `plan-apply-review` passed | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 4 |
| `bkit status route --workflow=plan --step=plan-review --require=verdict` floors a raw `PASS` row with an unchecked `possible` `CRITICAL` or `reviewFindings: null` below `PASS` | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 4 |
| `bkit status route --workflow=plan --step=plan-review --require=verdict` preserves `CONCERNS` on a checked unsettled `CRITICAL` row so Step 7 does not loop to round 2 | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 4 |
| Five plan and design review prompts carry the shared confidence/evidence/list-item clauses (with `Prior` in plan review only, no status written, and no `Failures` count rule added to design review) | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `bkit-plan-update` and `bkit-design-update` read the `bkit review open` artifact, skip rejected findings while recording their reasons, and surface unsettled `CRITICAL` findings at Gate 1 / `Risks & Open Questions` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `bkit-plan.md` Step 5 validates round-1 `possible` `CRITICAL` findings via `review open`/`check`, passes `plan-review-open.md` to Step 6 and round-2 reviewers, and sends round-2 `FAIL` straight to Failure Path without checks | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| `bkit-design.md` Step 7 records spike results via `review check` citing `design-spike.md` and Step 8 validates remaining `possible` `CRITICAL` findings before `bkit-design-update` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| Rendered `bkit-plan.md` and `bkit-design.md` preserve the `review open`/`check` flows identically across all five supported hosts (Claude, Cursor, Codex, Antigravity, OpenCode) | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

No breaking changes to existing status logs, CLI flags, or legacy reports. Legacy `plan-review` / `design-review` `step-done` rows without `reviewFindings` or `round`, and legacy review reports without `**Confidence:**`, remain valid on read (`confidence` defaults to unmarked `likely`).

**Proposed names and contract additions:**

- **Status snapshot field:** `reviewFindings` (and `round`) on `plan-review` and `design-review` `step-done` rows in `status.jsonl` — same entry shape as `challengeFindings` with `severity: CRITICAL|OPTIONAL`, optional `location`, no `goal`, and no derived `status`.
- **Engine symbols:** `SectionSeverity`, `ReviewSeverity`, `REVIEW_SEVERITY_ORDER`, `SectionFinding`, `parseSectionFindings`, and `mergeSectionFindings` in `.bkit/core/engine/commands/workflow/review-findings.ts`; optional `criticalFloor?: "FAIL" | "CONCERNS"` on `ReviewVerdictOptions`; `reviewRowAssessment` in `.bkit/core/engine/commands/workflow/summary-findings.ts`.
- **Derived workflow artifacts:** `docs/plans/{YYYYMM}/logs/{FID}/plan-review-open.md` and `docs/plans/{YYYYMM}/logs/{FID}/design-review-open.md` (written by `bkit review open --artifact`).
- **CLI JSON additions:** `bkit review open` adds `needsValidation` and `rejected` arrays and a `## Rejected Findings` section in its artifact; `bkit steps finish` adds `unmarkedConfidence` on `plan-review` and `design-review`.
- **Strict item-shape enforcement (behaviour change):** Plan and design reports that use `###` headings under `## CRITICAL` or `## OPTIONAL`, or write an out-of-set `**Confidence:**` value, are now refused by `bkit steps finish` through the existing report-repair path (`EXIT_INVALID`, `reask`) naming the list-item shape.

**Sensitive-file changes:** None — no CI workflow, hook, guard, permission file, secret config, or `scripts/gate/bkit-text-ceiling.json` is edited by agents (any word-ceiling raise required by the new prompt/workflow wording is run by the owner at a terminal per D24).

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** The new prompt and workflow wording in WS-8 and WS-9 will push `.bkit/core/prompts/` and `.bkit/core/workflows/` above their current ceilings in `scripts/gate/bkit-text-ceiling.json` (`85507` and `56987`), and the owner will run `pnpm bkit:text:ceiling update --reason "<why>"` at a terminal when Task 7 reports the measured overrun (D24, owner answer 13 December 2026) → if the ceiling is not raised by the owner, `pnpm bkit:text:ceiling check` and the static gate fail and block landing.
- **Assumption:** The P-1 `finding-check` status row type and its `why` / `--why` explanation field (`1237-finding-check-explanation-field-why`) remain canonical for plan and design checks → if `#1193` later renames `finding-check` or its fields, `review.ts`, `review-findings.ts`, `bkit-plan.md`, and `bkit-design.md` will need a coordinated update alongside build challenge.
- **Assumption:** `## CRITICAL` remains the only check-eligible section in plan and design review reports, `## OPTIONAL` stays unchecked, and `## OUT OF SCOPE` keeps its existing deferral route (`1113-review-out-of-scope-items-land-in-deferrals-ledger`, D5, D25) → if a new severity heading is introduced in those prompts later, `parseSectionFindings` will ignore it until extended.

No open owner questions remain: the parent design (`docs/plans/202612/883-validate-findings-make-design.md`) settled all four owner questions on 14 December 2026 (D3, D31, D34, D35) and `#1237` settled `why` / `--why` (`1237-finding-check-explanation-field-why`).

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest alternative (prompt-only plan/design finding fields without engine parsing, snapshots, or verdict floor — Ideate-1 B in `docs/plans/202612/883-validate-findings-make-design.md` § Approaches Considered):** Adds `**Confidence:**` and `**Evidence:**` to the five plan/design review prompts and leaves `review-findings.ts`, `steps.ts`, `review.ts`, `summary.ts`, and `status.ts` untouched. Leaves out engine-assigned `P`/`D` ids, `reviewFindings` snapshots across round-2 overwrites, `###` report-repair refusal, `bkit review open`/`check` integration, and the `reviewVerdict` floor. Gives up Success Criteria 1, 2, 3, and 5 for plan and design reviews (plan round 2 still loses round-1 findings when files are overwritten, and unchecked/missing reports can still read `PASS`). **Not taken** — settled by parent design D1, D25, and D28 (`Decision order` step 2: parent design decision D1; step 6, goals `Quality code out` and `Engine over agents` / `Checks over instructions`).
- **Floor all plan/design `CRITICAL` findings to `FAIL` in `reviewVerdict`:** Reuses build-challenge's `CRITICAL` → `FAIL` rule verbatim for `plan-review` and `design-review`. Rejected (`Decision order` step 3: `bkit-plan-review-1.md` and `bkit-design-review-1.md` assign `CONCERNS` to addressable `CRITICAL` caveats, and `bkit-plan.md` Step 7 loops back to Step 5 on `status route` `verdict = FAIL`; flooring an addressable unsettled `CONCERNS` finding to `FAIL` triggers a spurious round-2 loop or Failure Path instead of reaching Gate 1 per D20 and D32). Recorded in `1238-section-review-verdict-floor-concerns`.
- **Write a separate rejected-findings file for update prompts instead of extending `bkit review open --artifact`:** Adds a second artifact file per review step alongside `plan-review-open.md` / `design-review-open.md`. Rejected (`Decision order` step 5, maintainability / fewest moving parts; step 6, goal `One home per fact` and `Fewer tokens`): extending `renderOpenArtifact` with a `## Rejected Findings` section keeps one artifact per step for both round-2 reviewers and update prompts. Recorded in `1238-review-open-artifact-rejected-and-no-diff-for-plan-design`.
- **Future phase recommendation:** Once P-2 lands, `#1156` (checking that `bkit-plan-update` and `bkit-design-update` applied each finding id) reuses the exact `P`/`D` finding ids and `reviewFindings` snapshots created here without introducing a second id scheme (`Decision order` step 2: D9).

## Out of Scope

All items below are declared out of scope by the parent design (`docs/plans/202612/883-validate-findings-make-design.md` § Out of Scope) or covered by prerequisite P-1 (`#1237`), with existing deferral rows in `docs/deferrals.jsonl`.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Checking that `bkit-plan-update` and `bkit-design-update` applied every finding id | `Exempt`: this plan defines `P`/`D` finding ids and skips `rejected` items; judging whether updates applied the rest is a separate issue (D9). | `#1156` (existing deferral `883-oos-update-steps-applied-check`) |
| Audit, build verify, and ship deferred sweep reports | `Exempt`: parent design Q8 restricts the shared finding format to build challenge, plan review (with scope check), and design review. | Future phase (existing deferral `883-oos-shared-finding-format-audit-verify-sweep`) |
| Checking `OPTIONAL` (plan/design) or `MEDIUM`/`LOW` (build) findings before apply/build | `Exempt`: parent design Q2/Q9 and D5 restrict orchestrator checks to `possible` `CRITICAL` items in plan and design reviews. | Future phase (existing deferral `883-oos-validate-medium-findings`) |
| Measured comparative trial of review quality before vs after, and review health stats | `Exempt`: owner dropped the comparative trial (Q5, `883-decide-review-practices-without-comparative-trial`). | `#43` / future phase (existing deferrals `883-oos-measure-check-quality`, `883-oos-review-health-stats`) |
| SARIF writer, seeding `bkit:test:file`, and merging duplicate location matchers | `Exempt`: reports stay Markdown with in-repo readers; existing advisories and P-1 matchers suffice. | Future phase (existing deferrals `883-oos-sarif-writer`, `883-oos-seed-test-file-script`, `883-oos-merge-location-matchers`) |
| Plan review round limit above 2 or design review second round | `Exempt`: parent design keeps plan review bounded at 2 rounds (`plan-review-fail-gets-one-bounded-re-review`) and design review at 1 round (D12). | Parent design § Out of Scope |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Engine verification that plan and design update steps applied each finding id | `#1156`, `docs/deferrals.jsonl` (`883-oos-update-steps-applied-check`) | `bkit-plan-update.md`, `bkit-design-update.md`, `reviewFindings` (`P`/`D` ids) | Keep deferred — separate open issue `#1156` built directly on P-2's finding ids (D9). |
| Shared finding format for audit, build verify, and ship deferred sweep reports | `docs/deferrals.jsonl` (`883-oos-shared-finding-format-audit-verify-sweep`) | `review-findings.ts`, `steps.ts` | Keep deferred — out of scope per parent design Q8. |
| Break pre-existing `run-facts.ts` → `tests.ts` → `steps.ts` ESM import cycle | `docs/deferrals.jsonl` (`1240-break-preexisting-workflow-esm-cycle`) | `steps.ts`, `status.ts` | Keep deferred — plan-sized refactor; P-2 keeps `review-findings.ts` strictly a leaf module. |
| Stale prompt line citations in `.bkit/instructions.md` | `docs/failures.jsonl` (`instructions-drift-cites-stale-prompt-lines`) | `.bkit/instructions.md`, Task 5 `pnpm instructions:sync` | Keep separate unless touched prompt clauses trigger it; Task 5 verifies `instructions.test.ts` passes. |

## Security & Privacy

- [ ] **New API Route** — not applicable (CLI/workflow only, no HTTP routes).
- [ ] **New DB Table/Column** — not applicable (no database).
- [ ] **Role-Gated Mutation** — not applicable (local OS/CI user only).
- [x] **User Input** — `parseSectionFindings` validates `**Confidence:**` against closed set `proven|likely|possible` and refuses `###` headings; `bkit review check` validates identifiers, result/basis enums, and checkout-contained repo-relative `--evidence-file` paths.
- [x] **PII** — `bkit review check` scrubs `why` and `evidence.run` with `scrubSecrets` and caps both at 500 characters; prompt clauses forbid exploit payloads in `**Evidence:**` (`docs/security.md` § Public repo content, D18); no consumer names appear anywhere.
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [ ] **New Secret/Env Var** — not applicable.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** Verified `package.json` and `pnpm-lock.yaml` are in sync; no new runtime or dev dependencies are introduced.
- [x] **Dependency Versions:** Checked Node `v24.22.0`, pnpm `10.34.9`, git `2.56.0`, gh `2.102.0`. `pnpm bkit:deps:outdated` lists 9 non-blocking minor/major updates (`vitest` / `@vitest/coverage-v8` 5.1.0 → 5.1.2, `oxlint` 1.92.0 → 1.97.0, `oxlint-tsgolint` 7.0.2006 → 7.0.2009, `prettier` 3.9.10 → 3.10.2, `lint-staged` 17.6.0 → 17.7.0, `@types/node` 24.19.2 → 26.6.11, `cross-spawn` 7.1.2 → 8.0.0, `vite` 6.4.5 → 8.4.2); none blocks this build.
- [x] **Existing-Solution Search (reuse over duplicate):** In-repo, CLI and doc searches recorded in `Reuse Inventory`; every capability extends existing P-1 modules and prompts with zero new runtime files.
- [x] **User Context:** Access to all target files, design doc, ledgers and test suites confirmed; no missing user details.
- [x] **Project Context:** Queried active `docs/knowledge.jsonl`, `docs/decisions.jsonl`, `docs/deferrals.jsonl`, and `docs/failures.jsonl` rows. Key gotchas carried into tasks: `instructions-store-clause-text-and-local-entries-need-hand-edits`, `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`, `bkit-generate-graph-refresh-reads-index-not-worktree`, `plan-test-first-gt-separator-splits-as-junit-suite-path`, and `a-plan-line-reads-an-escaped-backtick-inside-a-code-span-not-a-double-backtick-span`.
- [x] **Project Documents:** Assessed `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/testing.md`, `docs/data-schema.md`, `docs/observability.md`, `docs/deployments.md`, and `docs/capabilities.md` via `.agents/docs.md`; sources recorded in `Documentation Consultation`.
- [x] **Prerequisite Plans:** P-1 (`#1237`, commit `620a97b7f`) is already landed on `origin/dev`; no remaining unlanded prerequisite plans.

### Conditional

- [ ] **Secrets & Env Vars:** Not applicable — no new secrets or env vars; `finding-check` text continues to use `scrubSecrets` (`workflows.ts`).
- [x] **Schema State:** Confirmed against `docs/data-schema.md` — bkit persists workflow state in JSONL status logs (`status.jsonl`) with no database; `reviewFindings` adds one optional snapshot array on `plan-review` and `design-review` `step-done` rows.
- [x] **Architecture & UI:** Topology checked against `docs/architecture.md` (leaf module `review-findings.ts`, command layer `steps.ts`, `review.ts`, `summary-findings.ts`, `summary.ts`, `status.ts`); `docs/design.md` not applicable (CLI/workflow/prompt only, no UI).
- [x] **Observability:** Checked against `docs/observability.md` § Log Format and § `[bkit-review]` prefix; all plan/design review warnings and diagnostics reuse `[bkit-review]`.
- [x] **Deployments & Setup:** Checked against `docs/deployments.md` § Consumer rollback path (item 5 extended in Task 7 to cover all three review steps); `docs/setup.md` not applicable (no local setup changes).
- [ ] **Notifications:** Not applicable — bkit has no alerts/toasts UI or notifications document.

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
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § File placement | covered | None — all edits extend existing engine command modules, prompts and workflows in their canonical locations. |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None — TypeScript ESM, Vitest `*.test.ts` / `*.integration.test.ts`, `dist/` rebuilt and committed in Task 7. |
| security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries, § Input validation, § Public repo content, § Shell Injection, § Word ceiling update | covered | None — `finding-check` inputs already validated and secret-scrubbed; security evidence names locations only (D18); word ceiling updates remain owner-only (D24). |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Tiers this project has, § Which tier does a behaviour need?, § Key test files, § Authoring rule test coverage | covered | Action: update `docs/testing.md` § Key test files in Task 7 to record the added plan/design test coverage. |
| data-schema | `docs/data-schema.md` | yes | `docs/data-schema.md` § Checkout records, `.bkit/core/.bkit/jsonl.md` § `finding-check` rows and `challengeFindings` snapshots | partial | Gap: both docs document `challengeFindings` only, not `reviewFindings`. Action: update both in Task 7. |
| observability | `docs/observability.md` | yes | `docs/observability.md` § Log Format, § `[bkit-review]` prefix | covered | None — `[bkit-review]` warning and diagnostic patterns already cover plan and design reviews. |
| deployments | `docs/deployments.md` | yes | `docs/deployments.md` § Consumer rollback path | partial | Gap: item 5 describes build-challenge rollback only. Action: extend item 5 to all three review steps in Task 7. |
| capabilities | `docs/capabilities.md` | yes | `docs/capabilities.md` § Register, § Architecture — modules | covered | Action: run `pnpm bkit:graph:refresh` in Task 7 so module symbol counts stay in sync. |
| design | `docs/design.md` | no — CLI, engine, prompt and workflow change with no UI surface | `none` | none | None. |
| setup | `docs/setup.md` | no — no local prerequisites, env vars or dev-setup changes | `none` | none | None. |
| noise | `docs/noise.md` | no — no log-level or error-tracker signal downgrades | `none` | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit has no database or database migrations; persistent state lives in per-run `status.jsonl` logs and repository JSONL ledgers (`docs/data-schema.md`, `.bkit/core/.bkit/jsonl.md`). P-2 reuses the P-1 `finding-check` row type unchanged and extends `step-done` rows for `plan-review` and `design-review` with the optional `reviewFindings` snapshot array.

### Data Schema Usage

- **Input (Read):** `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`workflow-started`, `step-done` with `challengeFindings` / `reviewFindings`, `finding-check`); review report markdown files (`plan-review-1.md`, `plan-review-2.md`, `plan-scope-check.md`, `design-review-1.md`, `design-review-2.md`, `design-spike.md`).
- **Output (Write):** `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`step-done` with `reviewFindings` and `round`; `finding-check` via `bkit review check`); `.bkit/friction.jsonl` (best-effort `steps-finish-unmarked-confidence/{step}` row when every finding in a review step omits `**Confidence:**`); `docs/plans/{YYYYMM}/logs/{FID}/plan-review-open.md` and `design-review-open.md` (derived artifacts via `bkit review open --artifact`).

### Data Schema Changes

- **ADD:** `status.jsonl` `step-done` field `reviewFindings` on `plan-review` and `design-review` rows — array of `{id, key, severity, title, confidence, confidenceMarked, location?, prior?, match?}` (or `null` when reports cannot be parsed), storing no derived status; `severity` is `CRITICAL|OPTIONAL`; `location` is optional; legacy rows without `reviewFindings` remain valid on read (`docs/data-schema.md`, `.bkit/core/.bkit/jsonl.md`).
- **ADD:** `status.jsonl` `step-done` field `round` (integer `>= 1`, equal to `attempt`) on `plan-review` and `design-review` rows so `bkit review open`/`check` and `summary.ts` resolve round numbers consistently alongside `build-challenge` (with `attempt` fallback for legacy rows).

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Plan and design section-item finding parser, merge, id assignment, `OPTIONAL` snapshot reading and verdict floor | `.bkit/core/engine/commands/workflow/review-findings.ts` | `git grep -n "review-findings" .bkit/core/engine/`, `git grep -n "snapshotFindings" -- '.bkit/core/engine/**/*.ts'`, `docs/capabilities.md` § Architecture — modules | `.bkit/core/engine/commands/workflow/review-findings.ts` — owns `parseFindings`, `mergeFindings`, `assignFindingIds`, `snapshotFindings`, `deriveFindingStatuses`, `matchRoundFindings`, `reviewVerdict`, `sectionLines`, `countedItems`, `LIST_ITEM`, `NONE_LINE` | EXTEND | Add `parseSectionFindings`, `mergeSectionFindings`, `OPTIONAL` severity and optional `location` in `SnapshotFinding`/`snapshotFindings`, and `criticalFloor` option in `reviewVerdict` inside the existing leaf module. |
| Plan and design report validation, `reviewFindings` snapshot write and `unmarkedConfidence` reporting | `.bkit/core/engine/commands/workflow/steps.ts` | `git grep -n "plan-review\|design-review\|REVIEW_AGENTS" .bkit/core/engine/commands/workflow/` | `.bkit/core/engine/commands/workflow/steps.ts` — owns `REVIEW_AGENTS`, `bodyProblem`, report-repair `reask`, and `challengeFindings` snapshot writing on `build-challenge` | EXTEND | Validate plan/design section items in `bodyProblem` (refusing `###` headings and out-of-set confidence via `reask`), write `reviewFindings` + `round`, emit `unmarkedConfidence` and all-unmarked friction row in `finish()`. |
| Open/rejected findings artifact generation and check recording for plan and design steps | `.bkit/core/engine/commands/workflow/review.ts` | `git grep -n "reviewFindings\|renderOpenArtifact" .bkit/core/engine/commands/workflow/` | `.bkit/core/engine/commands/workflow/review.ts` — owns `bkit review open` and `bkit review check` and already reads `matching.challengeFindings ?? matching.reviewFindings` and `stepPrefix` (`P`/`D`/`C`) | EXTEND | Restrict round-2 git diff generation to `build-challenge`, add `## Rejected Findings` with reasons and optional-location handling to `renderOpenArtifact`, fall back `round` to `attempt` for plan/design, and emit `needsValidation` and `rejected` arrays. |
| Floored verdict readers for `plan-review` and `design-review` | `.bkit/core/engine/commands/workflow/summary-findings.ts`, `summary.ts`, `status.ts` | `git grep -n "plan-review\|design-review" -- '.bkit/core/engine/**/*.ts' ':!*.test.ts'`, `git grep -n "status route" -- '.bkit/core/workflows/*.md'` | `summary-findings.ts` (`challengeRowVerdict`), `summary.ts` (`buildSummary`), `status.ts` (`route`) | EXTEND | Add `reviewRowAssessment` / `reviewRowVerdict` in `summary-findings.ts` and wire `reviewVerdict` with `criticalFloor: "CONCERNS"` into `summary.ts` and `status.ts` so no reader trusts a raw `PASS` header on missing reports or unchecked/unsettled `CRITICAL` findings. |
| Shared finding-fields wording across review and update prompts | `.bkit/instructions.md`, `.bkit/core/prompts/bkit-plan-review-1.md`, `bkit-plan-review-2.md`, `bkit-plan-scope-check.md`, `bkit-design-review-1.md`, `bkit-design-review-2.md`, `bkit-plan-update.md`, `bkit-design-update.md` | `git grep -n "challenge-field-confidence\|proven\|Confidence" .bkit/instructions.md .bkit/core/prompts/` | `.bkit/instructions.md` § Clauses (`challenge-field-confidence`, `challenge-field-prior`) and the seven existing prompt sources | EXTEND | Generalise and add shared clauses in `.bkit/instructions.md` § Clauses, apply via `pnpm instructions:sync` to the five review prompts (with list-item shape and no `Failures` rule on design review) and two update prompts (skip rejected with reasons, list unsettled `CRITICAL`). |
| Plan and design orchestrator validation and carry-over flows | `.bkit/core/workflows/bkit-plan.md`, `.bkit/core/workflows/bkit-design.md` | `git grep -n "review open\|review check\|validate" .bkit/core/workflows/` | `.bkit/core/workflows/bkit-plan.md` Steps 5–6 and `bkit-design.md` Steps 6–8 (mirroring `bkit-build.md` Step 11 `review open`/`check`) | EXTEND | Wire `bkit review open`/`check` into plan Step 5/6 (round-1 checks, open artifact to update and round 2, round-2 `FAIL` straight to Failure Path) and design Step 7/8 (record spike results via `review check` citing `design-spike.md`, check remaining `possible` `CRITICAL` before update). |
| Plan and design schema, CLI, catalog, rollback and test documentation | `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/cli.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/prompts.md`, `docs/data-schema.md`, `docs/deployments.md`, `docs/testing.md` | `git grep -n "challengeFindings\|Consumer rollback path" .bkit/core/.bkit/ docs/` | All seven existing documentation and index files | EXTEND | Document `reviewFindings`, extended `review open` output, plan/design workflow and prompt rows, all-three-steps consumer rollback note, and new test coverage; refresh mirrors and `dist/`. |

## Architecture & Component Changes

All changes extend existing P-1 engine modules, prompts, workflows, and documentation. No new runtime files, npm dependencies, or ledgers are added.

**Ledger rows:** `1238-section-review-verdict-floor-concerns`, `1238-review-open-artifact-rejected-and-no-diff-for-plan-design`

### Database Migrations

None — bkit owns no database or database migrations (`docs/data-schema.md` § Functions).

### Engine (Shared Findings & Verdict Readers)

Extends the P-1 leaf module and workflow commands to parse, snapshot, check, render, and floor verdicts for `plan-review` and `design-review`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/review-findings.ts`

- **Existence Check:** Exists.
- Add `SectionSeverity = "CRITICAL" | "OPTIONAL"`, `ReviewSeverity = Severity | "OPTIONAL"`, `REVIEW_SEVERITY_ORDER`, and `SectionFinding` interface (`severity: SectionSeverity`, `title`, `location?`, `confidence`, `confidenceMarked`, `evidence?`, `prior?`).
- Extend `SnapshotFinding` (`severity: ReviewSeverity`, `goal?: "in" | "out"`, `location: string` with empty string allowed when omitted) and `snapshotFindings` to accept `"OPTIONAL"` severity and absent `location` (defaulting to `""` while leaving `goal` undefined when absent for section reviews).
- Add `parseSectionFindings(text, source, cwd, warn?)`: parses `## CRITICAL` and `## OPTIONAL` outside fences/comments (`reviewSectionText`), refuses any `###` heading (or malformed top-level non-item line) under either heading with an error naming the list-item shape, groups each top-level `LIST_ITEM` with its indented sub-lines, extracts first-line and indented sub-line `**Confidence:**`/`**Evidence:**`/`**Location:**`/`**Prior:**` (sub-line wins; field text stripped from first line before title extraction per D35), extracts title as bold lead plus next sentence or first sentence without bold lead (D25), normalises `Confidence` (case/whitespace/backticks; out-of-set throws; absent → unmarked `likely`; `proven` without `Evidence` → `likely`), emits `[bkit-review]` warning when every finding in a non-empty report omits `Confidence`, and ignores `## OUT OF SCOPE`.
- Add `mergeSectionFindings(reports)` deduplicating by `findingKey(location ?? "", severity, title)` keeping stronger confidence (marked over unmarked, `proven > likely > possible`), preserving `evidence`/`prior`, counting `unmarkedConfidence`, and reporting `matchedBySeverity` pairs (`CRITICAL` vs `OPTIONAL`).
- Update `deriveFindingStatuses` budget sort to use `REVIEW_SEVERITY_ORDER` (keeping `needs-validation` strictly `possible` + `CRITICAL|HIGH`, so `OPTIONAL` is never checked).
- Add optional `criticalFloor?: "FAIL" | "CONCERNS"` (default `"FAIL"`) to `ReviewVerdictOptions` in `reviewVerdict` so `build-challenge` stays unchanged while `plan-review`/`design-review` floor raw `PASS` below `PASS` without upgrading addressable `CONCERNS` to `FAIL`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

- **Existence Check:** Exists.
- Define `SECTION_REVIEW_AGENTS = new Set(["bkit-plan-review-1", "bkit-plan-review-2", "bkit-plan-scope-check", "bkit-design-review-1", "bkit-design-review-2"])`.
- In `bodyProblem`: after existing declared count checks (preserving `Failures` / `countedItems` on plan reviews and adding no count rule to design reviews per `958-design-review-1-pass-rule-stays-in-prompt`), call `parseSectionFindings(text, artifact, ctx.cwd)` for `SECTION_REVIEW_AGENTS`; catch and return the error message so `steps finish` refuses with `EXIT_INVALID` and emits `reask` naming the list-item shape.
- In `finish()`: for `(workflow === "plan" && step === "plan-review")` (prefix `"P"`) and `(workflow === "design" && step === "design-review")` (prefix `"D"`), parse ordered reports via `parseSectionFindings`, merge via `mergeSectionFindings`, collect prior rounds' `reviewFindings` from `activeRunRows`, assign ids via `assignFindingIds({ prefix, round, priorIds })`, compute `match` via `matchRoundFindings` when `round > 1`, write `extras.round = round` and `extras.reviewFindings = [...]` (no derived status), emit `unmarkedConfidence` on `ctx.emit`, and log `[bkit-review]` warning + best-effort `.bkit/friction.jsonl` row (`steps-finish-unmarked-confidence/${step}`) when all findings omit `Confidence`. On parse error, set `extras.reviewFindings = null`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/review.ts`

- **Existence Check:** Exists.
- Resolve row round as `typeof r.round === "number" ? r.round : typeof r.attempt === "number" ? r.attempt : 1` in `latestStepSnapshot`, `foldedStepSnapshot`, and `open` target row lookup so legacy or attempt-keyed `plan-review`/`design-review` rows resolve their round accurately.
- Gate round-2 git diff scope generation (`tryWriteDiffArtifact`, `defaultRange`, `widenedDiffs`) to `step === "build-challenge" && targetRound >= 2`; for `plan-review` and `design-review`, write the findings artifact directly without running git diff (D12).
- Update `renderOpenArtifact` to omit backticks when `location` is empty, mark unsettled `CRITICAL` findings explicitly (`unsettled`), and append a `## Rejected Findings` section listing each rejected finding's `id`, `severity`, optional `location`, `title`, and latest check `basis` + `why` reason (or `None.` omitted when empty).
- Include `needsValidation` (unchecked `needs-validation` findings that are not `overBudget`, highest severity then report order) and `rejected` arrays in `bkit review open` emitted JSON.

#### [MODIFY] `.bkit/core/engine/commands/workflow/summary-findings.ts`, `.bkit/core/engine/commands/workflow/summary.ts`, and `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** All three files exist.
- `summary-findings.ts`: add `reviewRowAssessment(input, row, workflow, step)` using `snapshotFindings`, `deriveFindingStatuses`, and `reviewVerdict({ headerVerdict, derived, missingReport: row.reviewFindings === null, criticalFloor: "CONCERNS" })`, returning `{ effectiveVerdict, missingReport, uncheckedNeedsValidation, unsettledCritical }`.
- `summary.ts`: in `buildSummary`, when `workflow === "plan" && g.step === "plan-review"` or `workflow === "design" && g.step === "design-review"` and `row.reviewFindings !== undefined`, evaluate `reviewRowAssessment`:
  - Use `effectiveVerdict` instead of raw `row.verdict`.
  - When `missingReport` or `uncheckedNeedsValidation > 0`, never let `plan-apply-review`/`design-apply-review` clear the step to `PASS` (append a concern/failure reason per Success Criterion 5).
  - When `unsettledCritical > 0` (checked `unsettled` or `overBudget`), keep a `CONCERNS` reason (`{step}: {n} unsettled CRITICAL finding(s) remain for owner review`) even after `apply-review` applies them for Gate 1 / `Risks & Open Questions` (D20).
- `status.ts`: in `route()`, when `step === "plan-review" || step === "design-review"` and `last.reviewFindings !== undefined`, floor `out.verdict` via `reviewVerdict(..., { criticalFloor: "CONCERNS" })` so a raw `PASS` header with a missing report, unchecked `possible` `CRITICAL`, or unsettled `CRITICAL` never returns `PASS` while addressable `CONCERNS` stays `CONCERNS` and reviewer `FAIL` stays `FAIL`.

### Prompts & Shared Clauses

Extends shared clauses in `.bkit/instructions.md` and applies them to the five plan/design review prompts and two update prompts following `.bkit/core/.bkit/authoring.md`.

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** Exists.
- Add/generalise shared clauses under `§ Clauses` for finding confidence/evidence (and `Prior` on round 2), section list-item finding shape (one top-level `-` item, bold lead, indented sub-lines, no `###` headings, no status, security evidence names place only), and update-step handling of `bkit review open` (skip `rejected` with reason, surface unsettled `CRITICAL`).

#### [MODIFY] `.bkit/core/prompts/bkit-plan-review-1.md`, `bkit-plan-review-2.md`, `bkit-plan-scope-check.md`, `bkit-design-review-1.md`, `bkit-design-review-2.md`

- **Existence Check:** All five files exist.
- Carry the shared confidence, evidence, and list-item shape clauses; add `**Prior:**` (round 2 only) to the three plan review prompts; keep `Failures` count rule unchanged on plan review prompts and add no `Failures` count rule to design review prompts (`958-design-review-1-pass-rule-stays-in-prompt`); show a filled list-item example in `**Output format:**`.

#### [MODIFY] `.bkit/core/prompts/bkit-plan-update.md` and `bkit-design-update.md`

- **Existence Check:** Both files exist.
- Carry the shared update clause: read the `bkit review open` artifact when supplied, skip each `rejected` finding and record its reason in the updated document (without expanding scope or removing intentional exclusions), apply open/confirmed/unsettled items, and list unsettled `CRITICAL` findings under `Open Questions & Assumptions` (plan Gate 1) or `Risks & Open Questions` (design sign-off).

### Workflows

Wires `bkit review open` and `bkit review check` into `/bkit-plan` and `/bkit-design` with provider parity and stack-agnostic wording.

#### [MODIFY] `.bkit/core/workflows/bkit-plan.md`

- **Existence Check:** Exists.
- Step 5: on `REVIEW_ROUND` = 2, run `bkit review open --step=plan-review --round=1 --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/plan-review-open.md"` and include `plan-review-open.md` in all three reviewers' `Read:` lists (re-reading the whole updated plan, D12). After `steps finish`, route `REVIEW_VERDICT = FAIL and REVIEW_REDESIGN = true` or `REVIEW_VERDICT = FAIL and REVIEW_ROUND = 2` directly to **Failure Path** (no check lifts a round-2 `FAIL`, D32). On `REVIEW_ROUND` = 1 otherwise, run `bkit review open --step=plan-review --round=1 --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/plan-review-open.md"`, check each `needsValidation` item up to budget (reproduce via `bkit:test:file` else a timed read-only command, write no files; pause with `owner-pause`/`owner-answer` in-session or record `unsettled` headless if check risks harm; record via `bkit review check --step=plan-review --round=1 --attempt={REVIEW_ROUND}`), then refresh `plan-review-open.md`.
- Step 6: include `docs/plans/{YYYYMM}/logs/{FID}/plan-review-open.md` (if present) in `@bkit-plan-update`'s `Read:` list for both apply rounds.
- Preserve Step 5's single `steps finish` call, step numbers `[2, 3, 4, 5, 6, 7, 8]`, `status-holes` conditional-call structure, and `status resume` / Step 7 `status route` continuity.

#### [MODIFY] `.bkit/core/workflows/bkit-design.md`

- **Existence Check:** Exists.
- Step 7 (Spike): after `steps finish --step=design-spike`, run `bkit review open --step=design-review --round=1 --file="{STATUS}"` and record each spike-settled `possible` `CRITICAL` finding via `bkit review check --step=design-review --round=1 --attempt=1 ... --evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md"` so no second run happens (D33).
- Step 8 (Apply Review): run `bkit review open --step=design-review --round=1 --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-review-open.md"`, check every remaining `needsValidation` item up to budget (read-only command or `bkit:test:file`, write no files; pause with `owner-pause`/`owner-answer` in-session or record `unsettled` headless if check risks harm; record via `bkit review check --step=design-review --round=1 --attempt=1`), refresh `design-review-open.md`, and pass `docs/plans/{YYYYMM}/logs/{FID}/design-review-open.md` in `@bkit-design-update`'s `Read:` list.
- Preserve `status resume` across Steps 6, 7, and 8 (when `REVIEW_SPIKE` is true or false) and `status-holes` conditional-call structure.

### Documentation, Indexes & Mirrors

Updates all touched docs and indexes in the same change (`Index updates`), rebuilds `dist/`, re-renders all 5 host mirrors via `upgrade`, checks word ceilings (owner raise per D24 if exceeded), and verifies via a fresh scratch consumer dogfood run.

#### [MODIFY] `.bkit/core/.bkit/jsonl.md`, `docs/data-schema.md`, `.bkit/core/.bkit/cli.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/prompts.md`, `docs/deployments.md`, `docs/testing.md`

- **Existence Check:** All seven files exist.
- Document `reviewFindings`, `bkit review open` plan/design behaviour, updated plan/design workflow steps and prompt catalog rows, all-three-steps consumer rollback note in `docs/deployments.md` § Consumer rollback path (and `.bkit/core/.bkit/workflows.md`), and new test coverage in `docs/testing.md` § Key test files.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None — all changes extend existing P-1 engine modules, prompts, workflows, tests, and documentation; no existing file or test case is superseded or deleted.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Already appended at plan generation (`1238-section-review-verdict-floor-concerns`, `1238-review-open-artifact-rejected-and-no-diff-for-plan-design`). |
| `docs/data-schema.md` | Document `reviewFindings` and `round` on `plan-review` and `design-review` `step-done` rows in § Checkout records. |
| `.bkit/core/.bkit/jsonl.md` | Extend § `finding-check` rows and `challengeFindings` snapshots to cover `reviewFindings` (`CRITICAL\|OPTIONAL`, optional `location`, no derived status). |
| `.bkit/core/.bkit/cli.md` | Document `bkit review open` plan/design behaviour (`needsValidation`, `rejected`, `## Rejected Findings`, no git diff outside `build-challenge`). |
| `.bkit/core/.bkit/workflows.md` | Update `/bkit-design` Steps 6–8, `/bkit-plan` Steps 5–6, and § Consumer rollback path for all three review steps. |
| `.bkit/core/.bkit/prompts.md` | Update catalog rows for `bkit-plan-review-1`, `bkit-plan-review-2`, `bkit-plan-scope-check`, `bkit-design-review-1`, `bkit-design-review-2`, `bkit-plan-update`, and `bkit-design-update`. |
| `.bkit/instructions.md` | Add/extend shared clauses under § Clauses for plan/design review finding fields, list-item shape, and update-step rejection handling; sync with `pnpm instructions:sync`. |
| `docs/deployments.md` | Extend § Consumer rollback path item 5 to cover build challenge, plan review, and design review together. |
| `docs/testing.md` | Update § Key test files entries for the plan and design review unit and integration test coverage added in Tasks 1–6. |
| `docs/capabilities.md` | Refresh module symbol counts via `pnpm bkit:graph:refresh`. |

## Rollback Strategy

Code-only — `git revert` sufficient for this repository (rebuilding `dist/` and regenerating managed mirrors together). For a consumer repository, pin the previous `@cbartens/bkit` version and revert `bkit-build.md`, `bkit-plan.md`, and `bkit-design.md` together; older versions ignore `finding-check` status rows and extra `challengeFindings` / `reviewFindings` snapshot keys.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Shared section-item findings engine, steps finish, review open and verdict floor

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add plan and design section-item parsing, merging, `OPTIONAL` snapshot support, and section verdict flooring to `review-findings.ts`
  - **READ:** `docs/architecture.md`: leaf-module boundary for `review-findings.ts`
  - **READ:** `docs/testing.md`: unit tier rules and naming conventions
  - **READ:** `docs/security.md`: input validation and public-repo content rules
  - **UPDATE:** `SnapshotFinding` in `.bkit/core/engine/commands/workflow/review-findings.ts`: widen `severity` to `ReviewSeverity` (`Severity | "OPTIONAL"`) and make `goal` optional while allowing empty `location` for plan and design reviews
  - **UPDATE:** `snapshotFindings` in `.bkit/core/engine/commands/workflow/review-findings.ts`: accept `"OPTIONAL"` severity and omitted `location` (defaulting `location` to `""`, leaving `goal` undefined when omitted, preserving legacy build-challenge reads)
  - **UPDATE:** `stripTitleFields` in `.bkit/core/engine/commands/workflow/review-findings.ts`: support stripping inline `**Location:**` beside `**Confidence:**`, `**Evidence:**`, and `**Prior:**` for section items before title extraction (D35)
  - **UPDATE:** `deriveFindingStatuses` in `.bkit/core/engine/commands/workflow/review-findings.ts`: sort budget candidates with `REVIEW_SEVERITY_ORDER` while keeping `needs-validation` limited to `possible` `CRITICAL`/`HIGH` (`OPTIONAL` stays `open`)
  - **UPDATE:** `reviewVerdict` in `.bkit/core/engine/commands/workflow/review-findings.ts`: add optional `criticalFloor?: "FAIL" | "CONCERNS"` (default `"FAIL"`) in `ReviewVerdictOptions` so build challenge stays unchanged while plan and design reviews floor raw `PASS` below `PASS` without upgrading addressable `CONCERNS` to `FAIL`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review-findings.ts`: add `SectionSeverity`, `ReviewSeverity`, `REVIEW_SEVERITY_ORDER`, `SectionFinding`, `parseSectionFindings` (parses `## CRITICAL` and `## OPTIONAL` top-level list items outside fences/comments; title = bold lead plus next sentence or first sentence with no bold lead per D25; sub-line fields win over first-line fields per D35; optional `Location` builds key from severity and title alone; refuses `###` headings and out-of-set `Confidence` naming list-item shape; defaults absent `Confidence` to unmarked `likely` and emits `[bkit-review]` warning when all findings omit it; ignores `## OUT OF SCOPE`), and `mergeSectionFindings` (dedupes by key keeping stronger confidence, preserves `CRITICAL`/`OPTIONAL` severity pairs, counts `unmarkedConfidence`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review-findings.test.ts`: add unit tests covering section-item parsing, tagged bold leads, `###` and bad-confidence refusal, unmarked-confidence default and warning, merging/ids/`Prior`, and plan/design `reviewVerdict` flooring
  - **DONE WHEN:** `parseSectionFindings`, `mergeSectionFindings`, `OPTIONAL` `snapshotFindings`, and `criticalFloor` in `reviewVerdict` exist in `.bkit/core/engine/commands/workflow/review-findings.ts` with zero new non-leaf imports, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/review-findings.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `parses plan and design section items with tagged bold leads, optional location, and first-line or indented fields` fails on `parseSectionFindings` being absent or collapsing shared tagged bold leads into one title
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `refuses a level-3 heading or out-of-set confidence under CRITICAL or OPTIONAL` fails on `###` headings or invalid confidence values being accepted instead of throwing an error naming the list-item shape
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `defaults missing confidence to unmarked likely and emits all-unmarked warning` fails on missing confidence not defaulting to unmarked `likely` or omitting the `[bkit-review]` all-unmarked warning
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `merges section findings keeping stronger confidence, assigns P and D ids, and preserves Prior across rounds` fails on merged section findings dropping stronger confidence, losing severity pairs, or mis-assigning `P`/`D`/`Prior` ids
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `floors plan and design reviewVerdict below PASS on missing report, unchecked possible CRITICAL, or unsettled CRITICAL without upgrading CONCERNS` fails on `reviewVerdict` returning `PASS` or upgrading addressable `CONCERNS` to `FAIL` when `criticalFloor` is `CONCERNS`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Wire `bkit steps finish` for `plan-review` and `design-review` to validate item shape and write `reviewFindings` snapshots
  - **READ:** `docs/data-schema.md`: `status.jsonl` `step-done` snapshot shape
  - **READ:** `docs/observability.md`: `[bkit-review]` warning and best-effort friction row contract
  - **READ:** `docs/testing.md`: unit tier rules for `steps.test.ts`
  - **READ:** `REVIEW_AGENTS` in `.bkit/core/engine/commands/workflow/steps.ts`: existing review agent set and repairable-report flow
  - **UPDATE:** `bodyProblem` in `.bkit/core/engine/commands/workflow/steps.ts`: validate reports from `bkit-plan-review-1`, `bkit-plan-review-2`, `bkit-plan-scope-check`, `bkit-design-review-1`, and `bkit-design-review-2` through `parseSectionFindings` so `###` headings under `## CRITICAL`/`## OPTIONAL` and out-of-set `Confidence` values fail with `EXIT_INVALID` and `reask` naming the list-item shape, while keeping `Failures` / `countedItems` unchanged on plan reviews and adding no count rule to design reviews
  - **UPDATE:** `finish` in `.bkit/core/engine/commands/workflow/steps.ts`: for `plan/plan-review` (prefix `"P"`) and `design/design-review` (prefix `"D"`), parse ordered reports via `parseSectionFindings`, merge via `mergeSectionFindings`, collect prior-round `reviewFindings` ids and snapshots from `activeRunRows`, assign ids via `assignFindingIds`, compute `match` via `matchRoundFindings` on round 2+, write `extras.round` and `extras.reviewFindings` (no derived status; `null` on parse failure), emit `unmarkedConfidence` in `ctx.emit`, and log `[bkit-review]` warning plus best-effort `.bkit/friction.jsonl` row (`steps-finish-unmarked-confidence/${step}`) when every finding omits `Confidence`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: add unit tests covering `plan-review` round 1 and round 2 snapshots/match/overwrite survival, `design-review` snapshots without `Failures`, `unmarkedConfidence` output, and `reask` report repair on `###` headings and invalid confidence
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit steps finish` writes `reviewFindings` and `round` on `plan-review` and `design-review` rows, prints `unmarkedConfidence`, refuses `###` headings and bad confidence via `reask`, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/steps.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish writes reviewFindings snapshot with P ids for plan-review and prints unmarkedConfidence` fails on `plan-review` step-done row lacking `reviewFindings` with `P1-*` ids or output missing `unmarkedConfidence`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten` fails on round-2 `plan-review` losing round-1 snapshot or failing to record `match: "cited"` / `"key"` against round-1 `reviewFindings`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count` fails on `design-review` step-done row lacking `reviewFindings` with `D1-*` ids or rejecting valid design reports without `Failures`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish refuses plan or design report with level-3 finding heading or invalid confidence via reask report repair` fails on `steps finish` accepting a `###` heading under `## CRITICAL`/`## OPTIONAL` or an out-of-set `Confidence` instead of returning `EXIT_INVALID` with `reask` naming the list-item shape

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Extend `bkit review open` and `bkit review check` for plan/design snapshots, rejected/unsettled rendering, and no code diff outside `build-challenge`
  - **READ:** `docs/data-schema.md`: `finding-check` and `reviewFindings` record contract
  - **READ:** `docs/observability.md`: `[bkit-review]` diagnostic events
  - **READ:** `docs/security.md`: `--evidence-file` path containment and `scrubSecrets` redaction
  - **READ:** `docs/testing.md`: unit and integration tier boundaries for `review.test.ts` and `review.integration.test.ts`
  - **UPDATE:** `latestStepSnapshot` in `.bkit/core/engine/commands/workflow/review.ts`: fall back row round to `typeof r.attempt === "number" ? r.attempt : 1` when `r.round` is absent
  - **UPDATE:** `foldedStepSnapshot` in `.bkit/core/engine/commands/workflow/review.ts`: apply the same `round` → `attempt` → `1` fallback when folding across rounds
  - **UPDATE:** `renderOpenArtifact` in `.bkit/core/engine/commands/workflow/review.ts`: omit empty backticked location when `location` is empty, label unsettled `CRITICAL` findings clearly, and render a `## Rejected Findings` section listing each rejected finding's id, severity, optional location, title, check basis, and `why` reason
  - **UPDATE:** `reviewCommand` in `.bkit/core/engine/commands/workflow/review.ts`: gate round-2 git diff scope generation (`tryWriteDiffArtifact`, `defaultRange`, `widenedDiffs`) to `step === "build-challenge" && targetRound >= 2` so `plan-review` and `design-review` emit the findings artifact without running git diff (D12); include `needsValidation` (unchecked `needs-validation` items not `overBudget`, highest severity then report order) and `rejected` arrays in `review open` JSON output
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.test.ts`: add unit tests for plan round-2 no-diff open artifact with rejected reasons, design omitted-location handling, and plan/design check recording
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.integration.test.ts`: add real-CLI integration tests for round-1 plan snapshot survival across overwritten reports and design-spike evidence checks
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `bkit review open` emits `needsValidation` and `rejected`, renders `## Rejected Findings` without empty location backticks or git diff outside `build-challenge`, `bkit review check` records checks against `plan-review` and `design-review` snapshots, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.integration.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open for plan-review round 2 omits git diff and renders open, unsettled, and rejected findings with reasons` fails on `review open` trying to compute a git diff for `plan-review` round 2 or omitting `## Rejected Findings` with check reasons
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open for design-review handles findings with omitted location and exposes needsValidation items` fails on empty location rendering empty backticks or JSON output missing `needsValidation` and `rejected`
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review check records finding-check row against plan-review and design-review reviewFindings snapshots` fails on `review check` rejecting valid `P1-*`/`D1-*` findings or failing to resolve attempt-keyed rounds
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact` fails on end-to-end CLI flow losing round-1 findings or rejected reasons after round-2 report files overwrite round 1
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact` fails on end-to-end CLI flow rejecting `design-spike.md` evidence or omitting the rejection reason from `design-review-open.md`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Wire the `reviewVerdict` floor into all `plan-review` and `design-review` verdict readers (`summary-findings.ts`, `summary.ts`, `status.ts`)
  - **READ:** `docs/architecture.md`: command-layer dependency boundaries
  - **READ:** `docs/testing.md`: unit tier rules for `summary.test.ts` and `status.test.ts`
  - **READ:** `challengeRowVerdict` in `.bkit/core/engine/commands/workflow/summary-findings.ts`: existing build-challenge verdict flooring pattern
  - **READ:** `RESOLVED_BY` in `.bkit/core/engine/commands/workflow/summary.ts`: existing review resolution mapping
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary-findings.ts`: add `reviewRowAssessment(input, row, workflow, step)` using `snapshotFindings`, `deriveFindingStatuses`, and `reviewVerdict({ ..., criticalFloor: "CONCERNS" })` returning `{ effectiveVerdict, missingReport, uncheckedNeedsValidation, unsettledCritical }`
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: evaluate `plan-review` and `design-review` rows that carry `reviewFindings` through `reviewRowAssessment`, never letting `plan-apply-review`/`design-apply-review` clear `missingReport` or `uncheckedNeedsValidation > 0` to `PASS`, keeping a `CONCERNS` note when `unsettledCritical > 0` remains for owner Gate 1 / `Risks & Open Questions`, and allowing clean `PASS` when all `possible` `CRITICAL` findings were `rejected` by check and the apply step passed
  - **UPDATE:** `route` in `.bkit/core/engine/commands/workflow/status.ts`: floor `plan-review` and `design-review` `out.verdict` via `reviewVerdict({ ..., criticalFloor: "CONCERNS" })` when `last.reviewFindings !== undefined` so a raw `PASS` row with missing report or unchecked/unsettled `CRITICAL` never returns `PASS` while addressable `CONCERNS` stays `CONCERNS` and reviewer `FAIL` stays `FAIL`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: add unit tests verifying plan/design summary verdict flooring on missing reports, unchecked/unsettled `CRITICAL`, and rejected `CRITICAL`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.test.ts`: add unit tests verifying `status route` verdict flooring on raw `PASS` and `CONCERNS` preservation on checked unsettled `CRITICAL`
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** `summary.ts` and `status.ts` both floor `plan-review` and `design-review` verdicts through `reviewVerdict`, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/status.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `plan summary never reads PASS when plan-review has reviewFindings null or an unchecked possible CRITICAL` fails on `buildSummary` returning `PASS` when `plan-review` has `reviewFindings: null` or an unchecked `needs-validation` `CRITICAL`
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `design summary keeps CONCERNS when an unsettled CRITICAL finding was applied for Risks and Open Questions` fails on `buildSummary` clearing an unsettled `CRITICAL` design finding to `PASS` after `design-apply-review`
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `plan summary reads PASS when plan-review possible CRITICAL was rejected by check and apply step passed` fails on `buildSummary` leaving `CONCERNS` or `FAIL` when the only `possible` `CRITICAL` finding was rejected by `finding-check` and `plan-apply-review` passed
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route floors a raw PASS plan-review row with unchecked possible CRITICAL below PASS` fails on `status route --step=plan-review` returning raw header `PASS` despite unchecked `needs-validation` `CRITICAL`
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route preserves CONCERNS on plan-review with checked unsettled CRITICAL so Step 7 does not loop to round 2` fails on `status route --step=plan-review` upgrading addressable `CONCERNS` with a checked `unsettled` `CRITICAL` to `FAIL`

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Plan and design prompts, workflows, documentation, mirrors, ceilings and dogfood verification

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Update plan and design review and update prompts through `.bkit/instructions.md` § Clauses and sync (WS-8)
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Prompts Only, § Before You Save (MANDATORY: keep wording maximally dense, plain complete sentences with zero filler, zero `;` chaining, and zero conditions inside `()`, and route wording shared by 2+ shipped files through `.bkit/instructions.md` § Clauses)
  - **READ:** `docs/security.md`: § Public repo content (security evidence names the place, never an exploit payload, D18)
  - **READ:** `docs/testing.md`: § Authoring rule test coverage
  - **UPDATE:** `.bkit/instructions.md`: add/extend shared clauses in § Clauses for finding `Confidence`/`Evidence`/`Location`/`Prior` (no status written; security evidence names the place, never an exploit payload), plan/design list-item shape (one top-level `-` item per finding under `## CRITICAL`/`## OPTIONAL`, bold lead plus next sentence, indented sub-lines, no `###` headings), and update-prompt `bkit review open` handling (skip `rejected` items and record their reasons; list unsettled `CRITICAL` items for owner review); run `pnpm instructions:show`, `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, then `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-review-1.md`: apply the shared finding-fields and list-item-shape clauses (including `**Prior:**` on round 2 only), add a concise list-item example in `**Output format:**`, and keep `Failures` count rule unchanged
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-review-2.md`: apply the shared finding-fields and list-item-shape clauses (including `**Prior:**` on round 2 only), add a concise list-item example in `**Output format:**`, and keep `Failures` count rule unchanged
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-scope-check.md`: apply the shared finding-fields and list-item-shape clauses (including `**Prior:**` on round 2 only), add a concise list-item example in `**Output format:**`, and keep `Failures` count rule unchanged
  - **UPDATE:** `.bkit/core/prompts/bkit-design-review-1.md`: apply the shared finding-fields and list-item-shape clauses (omitting `Prior`), add a concise list-item example in `**Output format:**`, and keep `PASS` = no `CRITICAL` rule in prompt only with no `Failures` count rule (`958-design-review-1-pass-rule-stays-in-prompt`)
  - **UPDATE:** `.bkit/core/prompts/bkit-design-review-2.md`: apply the shared finding-fields and list-item-shape clauses (omitting `Prior`), add a concise list-item example in `**Output format:**`, and add no `Failures` count rule
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-update.md`: apply the shared update clause to read the `bkit review open` artifact when supplied, skip each `rejected` finding while recording its reason in the updated plan without expanding scope or removing intentional exclusions, apply open/confirmed/unsettled items, and list unsettled `CRITICAL` items under `Open Questions & Assumptions` for Gate 1
  - **UPDATE:** `.bkit/core/prompts/bkit-design-update.md`: apply the shared update clause to read the `bkit review open` artifact when supplied, skip each `rejected` finding while recording its reason in the updated design, apply open/confirmed/unsettled items, and list unsettled `CRITICAL` items under `Risks & Open Questions` for owner sign-off
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add prompt-contract unit tests for the five review prompts and two update prompts
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** all seven prompts follow `.bkit/core/.bkit/authoring.md` (zero filler, zero `;` chaining, zero conditions inside `()`, shared wording synced from `.bkit/instructions.md` § Clauses), and `pnpm bkit:test:file .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/audits/workflows/prompt-notation.test.ts .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan and design review prompts declare shared confidence, evidence, and list-item shape without adding Failures to design review` fails on the five review prompts lacking the shared confidence/evidence/list-item fields or `Prior` on plan review
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan and design update prompts read the open-findings artifact, skip rejected items with reasons, and surface unsettled CRITICAL items` fails on `bkit-plan-update.md` or `bkit-design-update.md` lacking rejected-item skipping with reason or unsettled `CRITICAL` surfacing

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Update `bkit-plan.md` and `bkit-design.md` for `possible` `CRITICAL` checks, Spike check recording, and round-2 open-list carry-over (WS-9)
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Workflows Only, § Before You Save (MANDATORY: keep wording maximally dense, plain complete sentences with zero filler, zero `;` chaining, and zero conditions inside `()`, and route wording shared by 2+ shipped files through `.bkit/instructions.md` § Clauses)
  - **READ:** `.bkit/core/workflows/bkit-build.md`: Step 11 `review open` and `review check` wording for cross-workflow alignment
  - **READ:** `docs/security.md`: § Input validation and harmful-check pause boundary
  - **READ:** `docs/testing.md`: § Authoring rule test coverage (`status-holes.test.ts`, `block-locality-audit.test.ts`, `slash-arg-expansion.test.ts`, `owner-wait-rows.test.ts`, `question-option-format.test.ts`)
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: in Step 5, on `REVIEW_ROUND` = 2 write `plan-review-open.md` via `bkit review open --step=plan-review --round=1 --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/plan-review-open.md"` and add `plan-review-open.md` to all three reviewers' `Read:` lists (re-reading the whole updated plan, D12); after `steps finish`, route `FAIL` with `Redesign = true` or `REVIEW_ROUND = 2` directly to **Failure Path** without checks (D32); on `REVIEW_ROUND` = 1 otherwise, run `bkit review open --step=plan-review --round=1 --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/plan-review-open.md"`, check each `needsValidation` item up to budget (reproduce via `bkit:test:file` else a timed read-only command, write no files; if a check risks harm, pause in-session via `owner-pause`/`owner-answer` with `Run check`/`Skip check`/`Stop` or record `unsettled` headless; record via `bkit review check --step=plan-review --round=1 --attempt={REVIEW_ROUND}`), then refresh `plan-review-open.md`; in Step 6, pass `plan-review-open.md` (if present) in `@bkit-plan-update`'s `Read:` list; keep Step 5's single `steps finish`, step numbers `[2..8]`, `status resume`, and Step 7 `status route` intact
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: in Step 7 (Spike), after `steps finish --step=design-spike`, run `bkit review open --step=design-review --round=1 --file="{STATUS}"` and record each spike-settled `possible` `CRITICAL` finding via `bkit review check --step=design-review --round=1 --attempt=1 ... --evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md"` (D33); in Step 8 (Apply Review), run `bkit review open --step=design-review --round=1 --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-review-open.md"`, check remaining `needsValidation` items up to budget (same stack-agnostic read-only / `bkit:test:file` and harmful-check rule, recording via `bkit review check --step=design-review --round=1 --attempt=1`), refresh `design-review-open.md`, and pass `design-review-open.md` in `@bkit-design-update`'s `Read:` list; preserve `status resume` across Steps 6–8
  - **UPDATE:** `.bkit/instructions.md`: register any shared workflow clause added across `bkit-plan.md` and `bkit-design.md` and run `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add workflow-shape and 5-host render parity unit tests for `bkit-plan.md` and `bkit-design.md`
  - **DEPENDS ON:** 2, 3, 5
  - **DONE WHEN:** `bkit-plan.md` and `bkit-design.md` follow `.bkit/core/.bkit/authoring.md` (zero filler, zero `;` chaining, zero conditions inside `()`, shared wording synced through `.bkit/instructions.md` § Clauses), pass `status-holes`, `block-locality-audit`, `slash-arg-expansion`, `owner-wait-rows`, `question-option-format`, and `instructions` checks, and `pnpm bkit:test:file .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts .bkit/core/engine/audits/workflows/question-option-format.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-plan.md Step 5 validates round-1 possible CRITICAL findings via review open and check, passes open artifact to update and round 2, and routes round-2 FAIL without checks` fails on `bkit-plan.md` missing `review open`/`review check`, `plan-review-open.md` wiring, or round-2 `FAIL` bypass
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-design.md records spike results via review check with design-spike.md and validates remaining possible CRITICAL findings before design-update` fails on `bkit-design.md` missing Step 7 spike `review check` or Step 8 `review open`/`review check` and `design-review-open.md` wiring
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts` fails on any of the five host transforms dropping `review open`, `review check`, or the open-findings artifact paths

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Update docs, indexes, mirrors, `dist/` build, capability graph, word-ceiling check, and dogfood verification (WS-11)
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Docs, § Before You Save (MANDATORY: keep wording maximally dense, plain complete sentences with zero filler, zero `;` chaining, and zero conditions inside `()`, and never name any consumer repo)
  - **READ:** `docs/architecture.md`: verify build output (`dist/`) and install mirror boundaries
  - **READ:** `docs/technology.md`: verify `dist/` build and conventions
  - **READ:** `docs/security.md`: verify word-ceiling owner boundary (D24)
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: current prompt and workflow ceilings (read-only; NEVER edit as an agent)
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: document `reviewFindings` and `round` on `plan-review` and `design-review` `step-done` rows (same snapshot entry shape, `CRITICAL|OPTIONAL` severity, optional `location`, no derived status, legacy-row compatibility)
  - **UPDATE:** `docs/data-schema.md`: document `reviewFindings` and `round` on `plan-review` and `design-review` `step-done` rows in § Checkout records
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: update `review open` verb description and output notes for `plan-review`/`design-review` (`needsValidation`, `rejected`, `## Rejected Findings`, no git diff outside `build-challenge`)
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update `/bkit-design` Steps 6–8, `/bkit-plan` Steps 5–6, and § Consumer rollback path for all three review steps
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: update catalog rows for `bkit-plan-review-1`, `bkit-plan-review-2`, `bkit-plan-scope-check`, `bkit-design-review-1`, `bkit-design-review-2`, `bkit-plan-update`, and `bkit-design-update` (`Index updates`)
  - **UPDATE:** `docs/deployments.md`: extend § Consumer rollback path item 5 to cover build challenge, plan review, and design review together (older versions ignore `finding-check` rows and extra `challengeFindings`/`reviewFindings` snapshot keys)
  - **UPDATE:** `docs/testing.md`: update § Key test files rows for the new plan and design review unit and integration coverage
  - **UPDATE:** `docs/capabilities.md`: refresh via `pnpm bkit:graph:refresh`
  - **DEPENDS ON:** 4, 5, 6
  - **DONE WHEN:** all docs and indexes match the code and follow `.bkit/core/.bkit/authoring.md`; `pnpm instructions:sync`, `pnpm build`, `pnpm tsx .bkit/core/engine/cli.ts upgrade`, and `pnpm bkit:graph:refresh` succeed leaving `bkit check` and `pnpm bkit:check:dist` green; `pnpm bkit:text:ceiling check` passes (or if it fails on the new prompt/workflow wording, stop and report the exact measured overrun per folder for the owner to run `pnpm bkit:text:ceiling update --reason "<why>"` per D24); and a fresh scratch consumer dogfood run (`node dist/cli.js install --all` + `node dist/cli.js check`) succeeds with the expected on-disk footprint (`Verify before complete`)
  - **TEST FIRST:** n/a — documentation, index updates, mirror/dist regeneration, ceiling check, and dogfood verification; behaviour tests are covered in Tasks 1–6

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

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `pnpm exec tsx .bkit/core/engine/cli.ts check` pass.
- [ ] **Static & Authoring Checks:** `pnpm bkit:gate:static`, `pnpm bkit:check:dist`, `pnpm bkit:lint:prose`, `pnpm instructions:show` / `instructions.test.ts`, and `pnpm bkit:text:ceiling check` (with owner-run `pnpm bkit:text:ceiling update --reason "<why>"` if the new prompt/workflow wording exceeds the current ceilings per D24) pass.
- [ ] **Build Configuration:** `tsconfig.json` excludes `*.test.ts` / `*.integration.test.ts` from `dist/`, and `pnpm build` + `pnpm bkit:check:dist` confirm committed `dist/` matches engine source.
- [ ] **Unit (`review-findings.test.ts`, `steps.test.ts`, `review.test.ts`, `summary.test.ts`, `status.test.ts`, `workflow-shape.test.ts`):** `pnpm test:coverage:unit` passes with all 22 new unit tests green and branch coverage floor met.
- [ ] **Integration (`review.integration.test.ts`):** `pnpm test:integration` passes against real temporary git repositories, status logs, and CLI invocations via `tsx`.
- [ ] **Dogfood Footprint (`Verify before complete`):** `node dist/cli.js install --all` + `node dist/cli.js check` in a fresh scratch consumer checkout succeeds and renders all five hosts cleanly.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1 — Check that a quieter second review is justified (15 December 2026 issue comment):** Run `/bkit-plan` on a draft plan containing one real omission and a similar draft plan containing an intentional exclusion in `Out of Scope`. Trace each finding id (`P1-*`) through round-1 `reviewFindings`, orchestrator `bkit review check`, `plan-review-open.md`, `@bkit-plan-update`, and round 2. Confirm independently that the revised plan covers the real omission and preserves the intentional exclusion, counting any dropped valid finding or unnecessary scope expansion even when the final verdict is clean.
- [ ] **Step 2 — Design review spike + check path:** Run `/bkit-design` on a design draft whose review raises one `possible` `CRITICAL` item requiring a spike (`Spike: true`) and one `possible` `CRITICAL` item checkable by read-only inspection. Confirm Step 7 records the spike result via `bkit review check` citing `design-spike.md`, Step 8 checks only the remaining item, `@bkit-design-update` skips any rejected item with its reason recorded, and any unsettled `CRITICAL` appears under `Risks & Open Questions`.
