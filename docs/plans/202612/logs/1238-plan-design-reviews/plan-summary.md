Verdict: PASS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

PASS

- No unresolved finding, failing check, open task, accepted limitation or open deferral.

## Decisions Taken Without You

- `1238-section-review-verdict-floor-concerns`. Decided by step 3.
- `1238-review-open-artifact-rejected-and-no-diff-for-plan-design`. Decided by step 3.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1238-plan-design-reviews/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1238-plan-design-reviews/plan-v1-draft.md`, `docs/plans/202612/logs/1238-plan-design-reviews/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1238-plan-design-reviews/related-deferrals.md`, `docs/plans/202612/logs/1238-plan-design-reviews/related-failures.md`, `docs/plans/202612/logs/1238-plan-design-reviews/plan-related-issues.md` |
| plan-review | CONCERNS | 14 | 1 | `docs/plans/202612/logs/1238-plan-design-reviews/plan-review-1.md`, `docs/plans/202612/logs/1238-plan-design-reviews/plan-review-2.md`, `docs/plans/202612/logs/1238-plan-design-reviews/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1238-plan-design-reviews/plan-v2-reviewed.md`, `docs/plans/202612/logs/1238-plan-design-reviews/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1238-plan-design-reviews/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1238-plan-design-reviews/plan-v1-draft.md`, `docs/plans/202612/logs/1238-plan-design-reviews/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1238-plan-design-reviews/related-deferrals.md`, `docs/plans/202612/logs/1238-plan-design-reviews/related-failures.md`, `docs/plans/202612/logs/1238-plan-design-reviews/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1238-plan-design-reviews/plan-review-1.md`, `docs/plans/202612/logs/1238-plan-design-reviews/plan-review-2.md`, `docs/plans/202612/logs/1238-plan-design-reviews/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1238-plan-design-reviews/plan-v2-reviewed.md`, `docs/plans/202612/logs/1238-plan-design-reviews/plan-update-check.md` |

## Acceptance Scenario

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
- **WHEN** a plan or design `## CRITICAL` finding is marked `possible` **→ THEN** at the start of the apply step (plan Step 6 for `APPLY_ROUND`; design Step 8, recording any committed `design-spike.md` result via `bkit review check` first so resume and stale-evidence checks both hold), the orchestrator checks each remaining `needsValidation` item with a timed read-only command or `bkit:test:file`, pauses if the check risks harm, and records `confirmed`, `rejected` (with reason and evidence) or `unsettled`.
- **WHEN** `bkit review open --artifact` writes the open-findings artifact **→ THEN** `@bkit-plan-update` and `@bkit-design-update` skip each `rejected` finding while recording its reason in the updated document (without failing `Verdict: FAIL`), apply open/confirmed/unsettled findings, and list unsettled `CRITICAL` items for Gate 1 or `Risks & Open Questions`.
- **WHEN** plan review round 2 runs after a round-1 `FAIL` **→ THEN** round 1's `reviewFindings` survive the overwritten report files in `status.jsonl`, round-2 reviewers read `plan-review-open.md` alongside the whole updated plan (no git diff scope) and cite `**Prior:**`, a round-2 `FAIL` goes straight to the Failure Path without a check, and a round-2 non-`FAIL` refreshes `plan-review-open.md` for `APPLY_ROUND` = 2 in Step 6.
- **WHEN** `workflows summary` (including `## Steps` and `## Assessment History`) or `status route` reads a `plan-review` or `design-review` row **→ THEN** `reviewVerdict` floors any missing report (`reviewFindings: null`), unchecked `possible` `CRITICAL`, or unsettled `CRITICAL` below `PASS` without upgrading an addressable `CONCERNS` review into a spurious round-2 `FAIL` loop.

### Concrete Example

**Setup:** The owner runs `/bkit-plan #1238` in a repository with P-1 installed. `plan-v1-draft.md` contains one real omission (a missing index update task) and one intentional exclusion documented in `Out of Scope`.

**Steps:**

1. Step 5 round 1 launches `@bkit-plan-review-1`, `@bkit-plan-review-2`, and `@bkit-plan-scope-check` in parallel → `plan-review-1.md` logs a `## CRITICAL` list item `**(plan edit)** Missing index update task.` with `**Confidence:** likely`, `**Evidence:** .bkit/core/.bkit/prompts.md:355`, and `plan-review-2.md` logs a `## CRITICAL` list item `**(plan edit)** Suspected broken caller on excluded surface.` with `**Confidence:** possible`, `**Evidence:** suspected caller`.
2. Step 5 runs `bkit steps finish --step=plan-review` → parses both reports, keeps distinct titles despite the shared `**(plan edit)**` bold lead, assigns `P1-1` and `P1-2`, writes `reviewFindings` to `status.jsonl`, and emits `unmarkedConfidence: 0`.
3. Step 6 counts `APPLY_ROUND` = 1 and runs `bkit review open --step=plan-review --round=1 --file="{STATUS}" --artifact=".../plan-review-open.md"` → emits `P1-2` in `needsValidation`. The orchestrator runs a read-only `git grep` proving the excluded surface has no broken caller, records `bkit review check --step=plan-review --round=1 --attempt=1 --id=P1-2 --key="..." --result=rejected --basis=read --why="No caller exists; exclusion is intentional" --evidence-file="..."`, and refreshes `plan-review-open.md`.
4. Step 6 invokes `@bkit-plan-update` reading `plan-review-open.md` → applies `P1-1` (adds the missing index update task), skips `P1-2` and records its rejection reason in the plan without expanding scope or failing `Verdict`, and keeps the intentional exclusion intact.
5. If round 1 had verdict `FAIL` and round 2 runs, Step 5 runs `bkit review open --step=plan-review --round=1 --artifact=".../plan-review-open.md"` to feed round 1's surviving `reviewFindings` to round-2 reviewers without generating a git diff, round 2 overwrites `plan-review-1.md`, `steps finish` still matches cited `**Prior:**` ids against round 1's snapshot in `status.jsonl`, and if round 2 returns `CONCERNS` or `PASS`, Step 6 runs `bkit review open --step=plan-review --round=2` to validate any new round-2 `possible` `CRITICAL` items and refresh `plan-review-open.md` before `APPLY_ROUND` = 2.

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
| Design review sets `Spike: true` for a `possible` `CRITICAL` claim that needs code run. | Step 7 runs `@bkit-design-spike` and commits `design-spike.md` via `steps finish --step=design-spike`; at the start of Step 8 (surviving resume and keeping `design-spike.md` clean under `checkStaleEvidence`), the orchestrator records spike-settled findings via `bkit review check --step=design-review` citing `design-spike.md`, then checks only remaining unchecked `possible` `CRITICAL` items (D33). |
| Plan review round 2 returns `Verdict: FAIL`. | Step 5 routes directly to **Failure Path** without running a finding check (a check never lifts a reviewer's `FAIL`, D32). |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** The new prompt and workflow wording in WS-8 and WS-9 will push `.bkit/core/prompts/` and `.bkit/core/workflows/` above their current ceilings in `scripts/gate/bkit-text-ceiling.json` (`85507` and `56987`), and the owner will run `pnpm bkit:text:ceiling update --reason "<why>"` at a terminal when Task 7 reports the measured overrun (D24, owner answer 13 December 2026) → if the ceiling is not raised by the owner, `pnpm bkit:text:ceiling check` and the static gate fail and block landing.
- **Assumption:** The P-1 `finding-check` status row type and its `why` / `--why` explanation field (`1237-finding-check-explanation-field-why`) remain canonical for plan and design checks → if `#1193` later renames `finding-check` or its fields, `review.ts`, `review-findings.ts`, `bkit-plan.md`, and `bkit-design.md` will need a coordinated update alongside build challenge.
- **Assumption:** `## CRITICAL` remains the only check-eligible section in plan and design review reports, `## OPTIONAL` stays unchecked, and `## OUT OF SCOPE` keeps its existing deferral route (`1113-review-out-of-scope-items-land-in-deferrals-ledger`, D5, D25) → if a new severity heading is introduced in those prompts later, `parseSectionFindings` will ignore it until extended.

No open owner questions remain: the parent design (`docs/plans/202612/883-validate-findings-make-design.md`) settled all four owner questions on 14 December 2026 (D3, D31, D34, D35) and `#1237` settled `why` / `--why` (`1237-finding-check-explanation-field-why`).

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1238
```
