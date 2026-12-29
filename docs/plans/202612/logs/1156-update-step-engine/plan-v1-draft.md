# Update Step: Engine Judges Each Review Finding Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

In `/bkit-design` Step 8 and `/bkit-plan` Step 6, the update agent (`@bkit-design-update`, `@bkit-plan-update`) applies the reviewers' findings and then sets its own `Verdict`. `bkit-design-update.md:84` and `bkit-plan-update.md:124` define `PASS` as "every `CRITICAL` item applied", so the agent that did the work also grades it, and nothing records what happened to each finding. Issue #1156 (from finding Q1 of the #1012 audit) reports that the update step said `PASS` in 10 of 12 audited runs while the reviewers raised concerns in 11. The self-set `PASS` matters: `RESOLVED_BY` in `.bkit/core/engine/commands/workflow/summary.ts` clears a failed `plan-review` or `design-review` once the later apply-review step passes.

This plan makes the engine the judge:

- `bkit review open --results` seeds a results file with one `pending` entry per finding id. The ids come from the `reviewFindings` snapshot that #1238 adds to the review step's `step-done` row.
- The update agent replaces each entry with `applied: {lines}` or `skipped: {reason}`.
- `bkit steps finish` refuses an incomplete or unprovable list. It checks applied lines against a `git diff -U0` of the updated document, derives `PASS` / `CONCERNS` / `FAIL`, writes that verdict into the document header and records a `findingResults` array on the `step-done` row.
- `bkit workflows summary` lists the skipped findings with their reasons.

Sources:

- `Narrative` and `Success Criteria` are taken word for word from the issue's `Outcome` and `Success criteria` fields (`plan-input-1.md`). The issue has no `Narrative` heading.
- No design document and no earlier plan exist for #1156. `docs/plans/202612/1156-update-step-engine-plan.md` is absent.
- #1238 delivers the engine-given finding ids (`P{round}-{n}` for plan, `D1-{n}` for design) and is a prerequisite plan.
- This plan implements the open deferral `883-oos-update-steps-applied-check`.

**Related Issues:**

- #1012 — Project goals audit (open) — https://github.com/cbartens/bkit/issues/1012
- #1082 — Area: Workflow reviews, gates and checks (open) — https://github.com/cbartens/bkit/issues/1082
- #1000 — Build: one engine command decides each fix-loop round (open) — https://github.com/cbartens/bkit/issues/1000
- #1013 — Tests in workflows: engine reads the verdict and routes the round (open) — https://github.com/cbartens/bkit/issues/1013
- #883 — Validate findings and make review converge (open) — https://github.com/cbartens/bkit/issues/883
- #1237 — Shared findings engine and build challenge validation (883) (closed) — https://github.com/cbartens/bkit/issues/1237
- #1238 — Plan and design reviews on shared findings engine (883) (open) — https://github.com/cbartens/bkit/issues/1238

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

The engine gives each review finding an id. The update agent's result lists every id as either applied (with the line it changed) or skipped (with the reason). The engine works out the verdict from that list. It refuses a result that leaves an id out.

### Success Criteria

- Each finding in the review reports carries an engine-given id.
- The update result is refused when an id is missing, or when an "applied" entry names no changed line.
- The engine, not the agent, sets PASS or FAIL. A skipped `CRITICAL` finding can't produce PASS.
- The run summary lists the skipped findings and their reasons.

### Process Sketch

- **WHEN** an apply-review step starts **→ THEN** `bkit review open --results` writes `plan-update-results.md` (or `design-update-results.md`) with one `pending` entry for every id in the review step's `reviewFindings` snapshot.
- **WHEN** the update agent finishes **→ THEN** each entry reads `applied: {lines}` or `skipped: {reason}`, and the agent leaves `Verdict: PENDING` in the updated document.
- **WHEN** `bkit steps finish` runs with `--finding-results` **→ THEN** it writes the derived verdict into the document header and a `findingResults` array onto the `step-done` row.
- **IF** an id is missing, unknown, duplicated or still `pending`, an applied entry names no line or an unchanged line, or a skipped entry has no reason **→ THEN** `steps finish` exits 6 with a `reask` to the update agent and writes no row.
- **IF** a `CRITICAL` finding is skipped and no `finding-check` row rejected it **→ THEN** the verdict is `FAIL` and the workflow takes its Failure Path. **IF** only `OPTIONAL` findings are skipped **→ THEN** the verdict is `CONCERNS`.
- **WHEN** `bkit workflows summary` builds the plan or design summary **→ THEN** a `## Skipped Findings` section lists each skipped id with its severity, title and reason.

### Concrete Example

**Setup:** The owner runs `/bkit-plan` on an issue. Review round 1 wrote a `plan-review` `step-done` row whose `reviewFindings` snapshot holds `P1-1` (`CRITICAL`), `P1-2` (`CRITICAL`) and `P1-3` (`OPTIONAL`). `bkit review check` rejected none of them.

**Steps:**

1. Step 6 runs `bkit review open --step=plan-review --round=1 ... --results=docs/plans/{YYYYMM}/logs/{FID}/plan-update-results.md` → the system writes three lines: `` - `P1-1` pending ``, `` - `P1-2` pending ``, `` - `P1-3` pending ``.
2. `@bkit-plan-update` edits `plan-v2-reviewed.md` and fills the results: `` - `P1-1` applied: 142, 150-153 ``, `` - `P1-2` applied: 210 ``, `` - `P1-3` skipped: the plan already caps this in TASK 4's DONE WHEN ``. It leaves `Verdict: PENDING` → no verdict is set yet.
3. Step 6 runs `bkit steps finish --workflow=plan --step=plan-apply-review ... --finding-results=docs/plans/{YYYYMM}/logs/{FID}/plan-update-results.md --prior=docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md` → the system diffs `plan-v2-reviewed.md` against `plan-v1-draft.md`, finds that lines 142, 150-153 and 210 changed, writes `Verdict: CONCERNS` into the header, and writes a `step-done` row with `findingResults` holding all three entries.
4. Step 7 runs `bkit workflows summary` → the summary's `## Skipped Findings` section lists `P1-3` (`OPTIONAL`) with the reason from step 2.

**Outcome:** The run continues to Gate 1. The owner reads in the summary that `P1-3` was skipped and why, and `status.jsonl` records per id what the update step did.

### Edge Cases

No design `Key Edge Cases` and no issue edge-case rows exist. The rows below are validation, error and boundary cases this plan adds.

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The results file leaves out an id from the snapshot | `steps finish` exits 6 with `problem` naming the missing id (`omits finding P1-2`) and a `reask` to the update agent. No row and no commit are written. The workflow re-asks once, and a second refusal takes the Failure Path. |
| The results file names an id that the snapshot lacks, or names one id twice | Exit 6 with a `reask` (`names unknown finding P9-1`, `lists finding P1-1 twice`). |
| An entry still reads `pending` | Exit 6 with a `reask` (`P1-1 is still pending`). |
| An applied entry names no line | Exit 6 with a `reask` (`P1-1 applied names no line`). |
| An applied entry names a line that the diff did not add, or one that does not border a removal | Exit 6 with a `reask` (`P1-1 applied line 40 is unchanged`). |
| An applied entry names a line inside the verdict header (above `<!-- verdict:end -->`) | Exit 6 with a `reask`. Header lines never count as changed. |
| A skipped entry gives no reason | Exit 6 with a `reask` (`P1-2 skipped gives no reason`). |
| A line in the results file is neither a heading, a blank line nor a finding entry | Exit 6 with a `reask` (`is not a finding result`). |
| A fix only removes text | The new-side lines next to the removal (`diffLines` anchors) count as changed, so `applied: {anchor}` passes. |
| A `CRITICAL` finding lost a conflict to stricter wording | The agent lists it as `applied` with the lines of the stricter wording, as today's `update-verdict-pass` clause counts it applied. |
| A `CRITICAL` finding is skipped, and a `finding-check` row rejected it | It counts as handled, so the verdict is not `FAIL` (#1238 rejected-finding rule). |
| A `CRITICAL` finding is skipped, and no check rejected it | The verdict is `FAIL`, and `[bkit-steps]` logs the skipped ids. |
| Only `OPTIONAL` findings are skipped | The verdict is `CONCERNS`. |
| Every finding is applied | The verdict is `PASS`. |
| The agent wrote its own verdict into the header in a review round | `steps finish` overwrites it with the derived verdict. |
| The matching review row has no `reviewFindings` snapshot (`null` after a parse failure, or a run that started before #1238) | The id checks are skipped, `findingResults` is `null`, the verdict is `CONCERNS`, and `[bkit-steps]` logs a warning (Q3). |
| The `plan-check` corrective pass moves lines after the results were written | The corrective Context tells the agent to keep the results' line numbers current. A stale number is refused at `steps finish` with a `reask`. |
| Plan round 2 edits `plan-v2-reviewed.md` in place | `steps finish` diffs against the document's `HEAD` copy, which the round-1 finish committed, instead of `--prior`. |
| `--finding-results` is missing on `plan-apply-review` or `design-apply-review` | `steps finish` exits 2 (`needs --finding-results`). |
| Neither a `HEAD` copy nor `--prior` exists | `steps finish` exits 2 and names the missing prior copy. |
| A skip reason is longer than 500 characters or holds a secret | The `why` stored on the row is secret-scrubbed with `scrubSecrets` and capped at 500 characters, as `finding-check` `why` is. |
| An owner-answer round runs the update agent | The agent still sets the verdict. This case is out of scope (see `Out of Scope`). |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md` § Tiers this project has: Static, Unit or Integration. @live (golden), E2E, fresh-DB replay and Smoke are `Not applicable` in this repo. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `diffLines` keeps its removed and added lines and adds the anchors of a pure-removal hunk | Unit | `.bkit/core/engine/commands/workflow/test-blocks.test.ts` | 1 |
| `diffLines` gives line 1 as the anchor of a removal at the top of the file | Unit | `.bkit/core/engine/commands/workflow/test-blocks.test.ts` | 1 |
| The results parser reads applied line lists and ranges, and skipped reasons | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 2 |
| A results line that is not a finding entry is refused | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 2 |
| A result that leaves out a snapshot id is refused (Success Criterion 2) | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 2 |
| An unknown or duplicate id is refused | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 2 |
| An entry still `pending` is refused | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 2 |
| An applied entry with no line is refused (Success Criterion 2) | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 2 |
| An applied line that the diff did not change, or that sits in the verdict header, is refused | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 2 |
| A skipped entry with no reason is refused | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 2 |
| A skipped `CRITICAL` finding no check rejected gives `FAIL`, and gives no `FAIL` once a check rejected it (Success Criterion 3) | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 2 |
| A skipped `OPTIONAL` finding gives `CONCERNS`, and all applied gives `PASS` | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 2 |
| `review open --results` seeds one `pending` entry per engine-given snapshot id (Success Criterion 1) | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 3 |
| `steps finish` refuses a `plan-apply-review` result with a missing id and re-asks `bkit-plan-update`, writing no row | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `steps finish` writes the derived verdict over the agent's header and records `findingResults` (Success Criterion 3) | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `design-apply-review` checks applied lines against the `--prior` draft | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| Plan round 2 checks applied lines against the `HEAD` copy when it exists | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `steps finish` refuses an apply-review step without `--finding-results` | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| A review row with no findings snapshot gives `CONCERNS` and a `[bkit-steps]` warning | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| End to end through the real CLI in a temp consumer checkout: review snapshot → `review open --results` → agent-filled results → `steps finish` writes the header verdict and `findingResults` | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 4 |
| The plan summary lists skipped findings with their reasons under `## Skipped Findings` (Success Criterion 4) | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 5 |
| The design summary marks a skipped finding that a check rejected | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 5 |
| Both update prompts fill the results file with one applied or skipped entry per id | Static | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| Both update prompts leave `Verdict: PENDING` in review rounds and set it only in owner-answer rounds | Static | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| `bkit-plan.md` Step 6 seeds `plan-update-results.md` and passes it to `@bkit-plan-update` and to `steps finish` with `--prior` | Static | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| `bkit-plan.md` Step 6's corrective `plan-check` Context keeps the results' line numbers current | Static | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| `bkit-design.md` Step 8 seeds `design-update-results.md` and passes `--finding-results` and `--prior` to `steps finish` | Static | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**Breaking change:** `bkit steps finish --workflow=plan --step=plan-apply-review` and `--workflow=design --step=design-apply-review` refuse a call without `--finding-results` (exit 2). The only callers are the shipped `bkit-plan.md` Step 6 and `bkit-design.md` Step 8, which this plan updates in the same change. `bkit upgrade` ships the engine and the workflows together. A consumer who pins an older engine keeps the older workflows, and older engines ignore the new `findingResults` row field.

**Agent-visible behaviour change:** In review rounds, the update agents no longer set `Verdict`, because `steps finish` sets it. The `update-verdict-pass`, `update-verdict-concerns` and `update-verdict-fail` clauses in `.bkit/instructions.md` stay for owner-answer rounds.

**New names:**

<!-- prettier-ignore -->
| Kind | Name | Where |
| --- | --- | --- |
| CLI flag | `--finding-results=<file>` | `bkit steps finish`, required for `plan-apply-review` and `design-apply-review` |
| CLI flag | `--prior=<file>` | `bkit steps finish`: the copy to diff against when `HEAD` does not track the updated document |
| CLI flag | `--results=<file>` | `bkit review open`: seeds the results file |
| Log artifact | `plan-update-results.md`, `design-update-results.md` | `docs/plans/{YYYYMM}/logs/{FID}/` |
| Status row field | `findingResults: [{id, result: "applied"\|"skipped", lines?, why?}] \| null` | `plan-apply-review` and `design-apply-review` `step-done` rows (`why` follows the #1193 free-text field name) |
| Output field | `findingResults` | `bkit steps finish` JSON output |
| Summary heading | `## Skipped Findings` | plan and design `summary.md` |
| Functions | `parseFindingResults`, `findingResultsProblems`, `updateVerdict` | `.bkit/core/engine/commands/workflow/review-findings.ts` |
| Function | `renderResultsStub` | `.bkit/core/engine/commands/workflow/review.ts` |
| Return field | `anchors` | `diffLines` in `.bkit/core/engine/commands/workflow/test-blocks.ts` |

**Sensitive-file changes:** None. The plan edits no CI workflow, hook, guard, secret or release file. `scripts/gate/bkit-text-ceiling.json` is read, never edited. Any ceiling raise is the owner's `pnpm bkit:text:ceiling update` (Task 8).

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption [check this first]:** #1238 lands before this plan's build, as its plan describes. It adds `reviewFindings` snapshots with ids `P{round}-{n}` and `D1-{n}` and a `round` field on `plan-review` and `design-review` `step-done` rows, and adds `bkit review open` runs (writing `plan-review-open.md` and `design-review-open.md`) to `bkit-plan.md` Step 6 and `bkit-design.md` Step 8. → If #1238 changes those names or drops the snapshot, Tasks 3, 4 and 7 have no ids to seed or check, and the build stops at Gate 1 until this plan is updated.
- **Assumption [check this first]:** The update agent can see, through its `Read` tool, the line numbers that `git diff -U0` reports for the updated document. Both count from the top of the file, including the 3-line verdict header that `steps stub` adds. → If an agent counts lines in a different way, a correct `applied` entry is refused as "unchanged". The `reask` absorbs one mistake. Repeated refusals would show up as Failure Path runs.
- **Assumption:** The `plan-check` corrective pass (Step 6 sub-step 4) edits few lines, so the corrective agent can keep the results' line numbers current when told to. → If it cannot, `steps finish` refuses with a `reask`, and a second refusal takes the Failure Path.
- **Assumption:** The prompt and workflow wording fits the word ceilings in `scripts/gate/bkit-text-ceiling.json`, or the owner raises them. → If the check fails, Task 8 stops and reports the measured overrun. Only the owner runs `pnpm bkit:text:ceiling update --reason "<why>"` (`docs/security.md` § Word ceiling update).
- **Q1 — What verdict a skipped `CRITICAL` finding gives:** When the update agent skips a `CRITICAL` finding that no check rejected, the engine must choose between stopping the run and letting it continue with a warning. → The owner decides at Gate 1.
  - A) `FAIL`: the run takes the Failure Path and the owner reruns or fixes it — this keeps today's prompt rule (`update-verdict-fail`) and stops a known-unfixed `CRITICAL` before Gate 1, but it ends some runs that an owner answer could have settled.
  - B) `CONCERNS`: the run continues to Gate 1, and the summary lists the skipped `CRITICAL` — fewer stopped runs, but a plan with a known-unfixed `CRITICAL` reaches the owner as a passing step.
  - Recommended: A) `FAIL` — `Decision order` step 2: today's prompt rule and the issue's criterion ("A skipped `CRITICAL` finding can't produce PASS") point that way, and a skipped `CRITICAL` that the agent judged a reviewer error should go through `bkit review check` as `rejected` instead (recorded in decision `1156-skipped-critical-finding-fails-apply-review`).
  - Default if unanswered: the plan assumes A.
- **Q2 — Where the reason for skipping a rejected finding is written:** #1238 tells the update agent to record each rejected finding's reason in the updated plan or design. This plan also writes every skip reason into the results file and onto the status row, so with both the same reason sits in two places. → The owner decides at Gate 1, because #1238's rule is an owner-confirmed decision.
  - A) Keep both: the updated document and the results file hold the reason — no change to #1238's confirmed wording, but each later reader of the plan pays tokens for a reason the summary already shows.
  - B) Results file only: the update prompts drop the in-document note for rejected findings — one home per fact and fewer tokens for build agents, but it departs from an owner-confirmed #1238 decision.
  - Recommended: B) results file only — `Decision order` step 6, goals `Fewer tokens` and `One home per fact`. Because it departs from an owner decision, it goes to the owner (`Decision order` step 1).
  - Default if unanswered: the plan assumes A.
- **Q3 — What happens when the review row has no findings snapshot:** A review step can end without a snapshot: the reports could not be parsed (`reviewFindings: null`), or the run started before #1238 shipped. With no ids, the engine cannot check the results. → The owner decides at Gate 1.
  - A) `CONCERNS` with a `[bkit-steps]` warning and `findingResults: null` — the run continues, and #1238 already floors that review's own verdict below `PASS`.
  - B) `FAIL` — no unchecked result ever passes, but a parse slip in a reviewer's report ends the run.
  - Recommended: A) `CONCERNS` — `Decision order` step 6, goal `Runs finish unattended`: the missing snapshot is already flagged by #1238's floor, so stopping again adds a human stop with no new information.
  - Default if unanswered: the plan assumes A.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

1. **Smallest approach (not taken):** No source design exists. The smallest change that meets the Outcome is to rewrite the two update prompts so the agent lists each id as applied or skipped in its document, while the agent keeps setting the verdict. It leaves out the engine verdict, the refusals and the summary section, and gives up Success Criteria 2-4: the agent still grades itself, which is the defect #1156 reports. `Decision order` step 1 drops it because it fails the issue's Success Criteria. The issue's `Outcome` (owner-filed) settles that the engine derives the verdict.
2. **Results inside the updated plan or design body (rejected):** A `## Finding Results` section in `plan-v2-reviewed.md`. Every later build agent would read it on every request. `Decision order` step 5 (running cost) picks the separate log file (decision `1156-update-results-log-artifact-engine-sets-verdict`).
3. **Trust the agent's line numbers unchecked (rejected):** It is simpler, but an `applied` entry could name any line, and the issue asks for the refusal when an applied entry "names no changed line". `Decision order` step 1 (incorrect against Success Criterion 2). The plan diffs against the prior copy (decision `1156-applied-lines-checked-by-diff-against-prior-copy`).
4. **A second hunk parser in `review-findings.ts` (rejected):** `diffLines` in `test-blocks.ts` already parses `-U0` hunk headers. `Decision order` step 2 (existing code) and `Improve over duplicate`: the plan extends it with `anchors`.
5. **The agent writes the results file from scratch (rejected):** The update agents' tool set is `Read, Grep, Glob, Edit, Bash` (`.bkit/core/.bkit/prompts.md`), with no `Write`, and a hand-typed list can miss ids. An engine-seeded stub with every id makes a missing id rare and keeps the tool set. `Decision order` step 5 (usability, fewest moving parts).
6. **Future phase:** Extend per-id results to owner-answer rounds once owner answers carry engine ids (deferral `1156-oos-owner-answer-rounds-engine-verdict`), and to the build fix loop under #1000 and #1013 (deferral `1156-oos-build-fix-loop-update-check`).

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Design and plan update steps only. Build's fix loop has its own route ([#1000](https://github.com/cbartens/bkit/issues/1000), [#1013](https://github.com/cbartens/bkit/issues/1013)). | `Exempt`: the issue's `Constraints and non-goals` limit #1156 to the design and plan update steps (deferral `1156-oos-build-fix-loop-update-check`). | #1000, #1013 |
| An engine-derived verdict for owner-answer rounds of `@bkit-plan-update` and `@bkit-design-update` (the close-path `## Owner answers` runs) | `Exempt`: those rounds apply owner answers, not review findings, so they have no snapshot ids, and they run without `steps finish`. The Outcome names review findings only (deferral `1156-oos-owner-answer-rounds-engine-verdict`). | A follow-up issue once owner answers carry engine ids |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| A second `-U0` hunk parser, `addedLines` in `.bkit/core/engine/tools/grammar-density.ts:85`, duplicates `diffLines` | In-repo search for this plan | Task 1 (`diffLines`) | Keep separate. Folding it into `diffLines` is a refactor outside #1156 that a human can file. |
| `bkit-plan-update` seeds a later plan copy with the prior verdict header still in the body | `docs/failures.jsonl` `plan-update-stub-keeps-prior-verdict-header` (OPEN) | Tasks 4 and 6 (header handling) | Keep with #1238, whose plan covers it. |
| Neither apply-review call lists `plan-input-{RUN}.md` in `Read`, so issue `Out of Scope` items cannot be copied word for word | `docs/deferrals.jsonl` `1178-plans-carry-issue-challenge-low-bkit-core-workflows-bkit-plan-md-409` (OPEN) | Task 7 (`bkit-plan.md` Step 6 Context) | Needs a human decision. It touches the same Read list but adds no part of the #1156 Outcome. |
| Owner-answer rounds write no decision rows per answer | `docs/deferrals.jsonl` `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-53-375f44bb` | The owner-answer exclusion above | Keep deferred. It pairs with `1156-oos-owner-answer-rounds-engine-verdict`. |
| Word ceilings near their limit for prompts and workflows | `docs/deferrals.jsonl` `1151-rules-say-workflow-challenge-low-scripts-gate-bkit-text-ceiling-json-3`, `885-necessity-simplicity-across-challenge-low-scripts-gate-bkit-text-ceiling-json-3-5156a5a4` | Tasks 6-8 (prompt and workflow wording) | Keep deferred. Task 8 reports any overrun for the owner. |

## Security & Privacy

- [ ] **New API Route** — not applicable: no HTTP routes.
- [ ] **New DB Table/Column** — not applicable: no database. `findingResults` is a field on a `status.jsonl` row (see `Data Schema Integration`).
- [ ] **Role-Gated Mutation** — not applicable.
- [x] **User Input** — the agent-written results file is untrusted-shaped input (`docs/security.md` § Untrusted Content & Prompt Injection, § Input validation). `parseFindingResults` accepts only the exact entry grammar, refuses every other line, and treats ids as data matched against the snapshot. Line numbers are parsed as integers. `why` is secret-scrubbed with `scrubSecrets` and capped at 500 characters before it reaches the committed `status.jsonl`, as `bkit review check` does for `finding-check` `why`. The `--finding-results` and `--prior` paths must resolve inside the checkout (the `--evidence-file` containment rule of `bkit review check`).
- [ ] **PII** — not applicable: no personal data. Skip reasons are scrubbed as above.
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [ ] **New Secret/Env Var** — not applicable.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** no new packages. `package.json` and `pnpm-lock.yaml` are unchanged.
- [x] **Dependency Versions:** `pnpm bkit:deps:outdated` exits 1 with outdated packages, none blocking: `@vitest/coverage-v8` 5.1.0→5.1.2, `oxlint-tsgolint` 7.0.2006→7.0.2009, `vitest` 5.1.0→5.1.2, `lint-staged` 17.6.0→17.7.0, `oxlint` 1.92.0→1.97.0, `prettier` 3.9.10→3.10.2, `@types/node` 24.19.2→26.6.11, `cross-spawn` 7.1.2→8.0.0, `vite` 6.4.5→8.4.2. Toolchain: Node v24.22.0 (`.nvmrc` 24), pnpm 10.34.9, git 2.56.0, gh 2.102.0.
- [x] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [x] **User Context:** the worktree `/Users/christian/Documents/GitHub/bkit/.worktrees/1156-update-step-engine` is readable and writable. No user details are missing. The owner choices are Q1-Q3.
- [x] **Project Context:** `docs/decisions.jsonl` rows `958-engine-facts-go-to-status-jsonl-md-is-prose-only`, `958-report-header-declares-its-count-rule` and the `1238-*` rows were read. `docs/knowledge.jsonl` holds no row on update verdicts (searched for `apply-review`, `plan-update`, `design-update`, `verdict header`, `U0`, with a known hit `steps finish` confirming the search works).
- [x] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` were assessed through `.agents/docs.md` (see `Documentation Consultation`). The test strategy follows `docs/testing.md` § Which tier does a behaviour need?
- [x] **Prerequisite Plans:** #1238 — Plan and design reviews on shared findings engine (`docs/plans/202612/1238-plan-design-reviews-plan.md`), PLANNED and owner Gate-1 confirmed, not built. It must land first.

### Conditional

- [ ] **Secrets & Env Vars:** not applicable: no new credentials.
- [x] **Schema State:** `status.jsonl` `step-done` rows were checked against `docs/data-schema.md` § Checkout records and `.bkit/core/.bkit/jsonl.md` § `finding-check` rows and `challengeFindings` snapshots.
- [x] **Architecture & UI:** engine helpers stay in `.bkit/core/engine/commands/workflow/` with tests beside the code (`docs/architecture.md` § File placement). No UI.
- [x] **Observability:** the new `[bkit-steps]` lines follow `docs/observability.md` § Log Format.
- [x] **Deployments & Setup:** `docs/deployments.md` § Consumer rollback path item 5 gains `findingResults`. CI and branch behaviour are unchanged.
- [ ] **Notifications:** not applicable: no alerts or toasts.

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

`.agents/docs.md` was read as the index.

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — new engine logic and flags | `docs/architecture.md` § File placement, § Package boundaries | covered | None. New logic extends files in `.bkit/core/engine/commands/workflow/`, and no new file is added. |
| technology | `docs/technology.md` | yes — TypeScript engine, Vitest, git CLI | `docs/technology.md` § Stack | covered | None. `git diff --no-index -U0` runs through `runGit` in `.bkit/core/engine/commands/lib.ts`. |
| security | `docs/security.md` | yes — an agent-written file is parsed, and text reaches a committed row | `docs/security.md` § Untrusted Content & Prompt Injection, § Input validation, § Word ceiling update | covered | None. Strict grammar, `scrubSecrets`, 500-character cap and path containment (Tasks 2 and 4). The ceiling raise stays with the owner (Task 8). |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Tiers this project has, § Which tier does a behaviour need?, § Test first, § Key test files, § Authoring rule test coverage | covered | `§ Key test files` gains rows for the new coverage (Task 8). |
| data schema | `docs/data-schema.md` | yes — a new `status.jsonl` row field | `docs/data-schema.md` § Checkout records; `.bkit/core/.bkit/jsonl.md` § `finding-check` rows and `challengeFindings` snapshots | covered | Add `findingResults` to both (Task 4). |
| observability | `docs/observability.md` | yes — new `[bkit-steps]` lines | `docs/observability.md` § Log Format, § `[bkit-steps]` prefix, § `[bkit-review]` prefix | covered | Add the two new `[bkit-steps]` patterns (Task 4). |
| deployments | `docs/deployments.md` | yes — consumer rollback across versions | `docs/deployments.md` § Consumer rollback path | partial | Item 5 names `challengeFindings` and `finding-check` only. Add `findingResults` (Task 4). |
| capabilities | `docs/capabilities.md` | yes — reuse search | `docs/capabilities.md` (review-findings node) | covered | Regenerate the graph after the change (Task 8). |
| design | `docs/design.md` | no — no UI | none | none | None. |
| noise / setup | `docs/noise.md`, `docs/setup.md` | no — no local-setup or noise change | none | none | None. |
| authoring (bkit-repo doc) | `.bkit/core/.bkit/authoring.md` | yes — prompts, workflows and docs are edited | § Which Sections Apply, § All Agent-Read Files, § Prompts and Workflows, § Prompts Only, § Workflows Only, § Docs, § Before You Save | covered | Carried into Tasks 3, 4, 6, 7 and 8 as `READ` lines. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

No database. The only data store touched is the run's `status.jsonl` (`docs/data-schema.md` § Checkout records).

### Data Schema Usage

- **Input (Read):** `plan-review` and `design-review` `step-done` rows: `round`, `attempt`, `reviewFindings[].id`, `reviewFindings[].severity`, `reviewFindings[].title` (added by #1238). `finding-check` rows: `id`, `result`, read through `activeCheckRows` and `deriveFindingStatuses`. The `workflow-started` row bounds the active run (`activeRunRows`).
- **Output (Write):** the `plan-apply-review` and `design-apply-review` `step-done` rows gain `findingResults`.

### Data Schema Changes

- **ADD:** `findingResults` on `plan-apply-review` and `design-apply-review` `step-done` rows (type: `[{id: string, result: "applied"|"skipped", lines?: number[], why?: string}] | null`; `null` when the matching review row had no snapshot). `why` is secret-scrubbed and capped at 500 characters. Older engines ignore the field on read.
- **MODIFY:** `Step` in `.bkit/core/engine/ledgers/status.ts` gains `findingResults?: unknown`, beside `challengeFindings?: unknown`.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Changed lines of the updated document | `.bkit/core/engine/commands/workflow/test-blocks.ts` | `git grep -n "diffLines"`; `rg -n "@@ -\\(" .bkit/core/engine`; `docs/capabilities.md` | `diffLines` in `test-blocks.ts` — parses `-U0` hunks into removed and added lines, but gives no new-side line for a pure removal. `addedLines` in `tools/grammar-density.ts` — added lines only. The `HUNK` regex in `branches.ts` — branch-specific. | EXTEND | Add `anchors` (the new-side lines beside a pure removal) to the `diffLines` result. Its only caller is its own test. |
| Running the diff between two files | `.bkit/core/engine/commands/lib.ts` | `rg -n "export function runGit\|export function git" .bkit/core/engine/commands/lib.ts`; `git diff --no-index` exit-code docs | `runGit` — returns `{ok, stdout, stderr}`, where `ok` is false on exit 1 (differences found) | EXTEND (use as is) | Call `runGit` with `git diff --no-index -U0 -- <prior> <doc>` and accept output when `stdout` holds hunks or is empty. Use `git show HEAD:<doc>` for the `HEAD` copy. No change to `lib.ts`. |
| Parse and check results; derive the verdict | `.bkit/core/engine/commands/workflow/review-findings.ts` | `rg -n "export function" review-findings.ts`; `rg -ln "applied\|skipped" .bkit/core/engine/commands/workflow`; `docs/capabilities.md` review-findings node | `review-findings.ts` — the shared findings engine: `snapshotFindings`, `activeCheckRows`, `deriveFindingStatuses`, `reviewVerdict` | EXTEND | Add `parseFindingResults`, `findingResultsProblems` and `updateVerdict` beside `reviewVerdict`, reading severities from `snapshotFindings` and rejected status from `deriveFindingStatuses`. |
| Seed the results file with every id | `.bkit/core/engine/commands/workflow/review.ts` | `rg -n "renderOpenArtifact\|reviewCommand" review.ts`; `rg -n "STUB_HEADER\|function stub" steps.ts` | `reviewCommand` `open` verb with `--artifact` (writes the open-findings artifact from the snapshot); `steps stub` (copies a document under a `PENDING` header, with no ids) | EXTEND | Add `--results=<file>` to `review open` and `renderResultsStub`. The verb already loads the snapshot for the requested round. |
| Check results, write the verdict header and the row field at finish | `.bkit/core/engine/commands/workflow/steps.ts` | `rg -n "build-challenge" steps.ts`; `rg -n "function finish\|function readHeader\|STUB_HEADER" steps.ts` | `finish` — already holds a per-step branch for `build-challenge` snapshots, the `reask` / `EXIT_INVALID` refusal path and `readHeader` | EXTEND | Add the `plan/plan-apply-review` and `design/design-apply-review` branch before the agent header loop. Add `--finding-results` and `--prior` to `stepsCommand`. |
| Row field type | `.bkit/core/engine/ledgers/status.ts` | `rg -n "challengeFindings" .bkit/core/engine/ledgers/status.ts` | `Step` — `challengeFindings?: unknown` | EXTEND | Add `findingResults?: unknown`. |
| Summary of skipped findings | `.bkit/core/engine/commands/workflow/summary.ts` | `rg -n "Rejected Findings\|RejectedSummaryItem\|## " summary.ts summary-findings.ts` | `buildSummary` renders `### Rejected Findings` for build challenge. `RejectedSummaryItem` in `summary-findings.ts` | EXTEND | Add a `## Skipped Findings` section for the plan and design workflows, built from the active run's apply-review rows. |
| Update prompt contract | `.bkit/core/prompts/bkit-plan-update.md`, `.bkit/core/prompts/bkit-design-update.md`, `.bkit/instructions.md` | `pnpm instructions:show --file bkit-plan-update.md`; `rg -n "update-verdict" .bkit/instructions.md` | The `set-verdict` and `update-verdict-*` clauses (shared by both prompts) | EXTEND | Add one shared clause for filling the results file, and scope the verdict step to owner-answer rounds. |
| Workflow wiring | `.bkit/core/workflows/bkit-plan.md`, `.bkit/core/workflows/bkit-design.md` | `rg -n "plan-apply-review\|design-apply-review" .bkit/core/workflows` | Step 6 and Step 8 `steps finish` calls; #1238's `review open` call | EXTEND | Add `--results` to the `review open` call, and `--finding-results` / `--prior` to `steps finish`. |

No row is `NEW`, so no `[NEW]` file is added.

## Architecture & Component Changes

**Ledger rows:** `1156-update-results-log-artifact-engine-sets-verdict`, `1156-applied-lines-checked-by-diff-against-prior-copy`, `1156-skipped-critical-finding-fails-apply-review`, `1156-oos-build-fix-loop-update-check`, `1156-oos-owner-answer-rounds-engine-verdict`

### Database Migrations

None. `status.jsonl` gains an optional row field, and no migration is needed (`.agents/rules.md` § bkit migrations: older readers ignore unknown fields).

### Engine (`.bkit/core/engine/`)

#### [MODIFY] `.bkit/core/engine/commands/workflow/test-blocks.ts`

- **Existence Check:** the file exists, and `diffLines` is at line 195.
- `diffLines(diff)` returns `{ removed, added, anchors }`. For each hunk `@@ -a,b +c,0 @@` (a pure removal), `anchors` gains `c` and `c + 1`, dropping `0`. Other hunks add no anchors.

#### [MODIFY] `.bkit/core/engine/commands/workflow/review-findings.ts`

- **Existence Check:** the file exists. `snapshotFindings`, `activeCheckRows`, `deriveFindingStatuses` and `reviewVerdict` are at lines 572-1066.
- `parseFindingResults(text)` reads one entry per top-level list item: `` - `{id}` pending ``, `` - `{id}` applied: {n|n-m}[, …] `` or `` - `{id}` skipped: {why} ``. Headings and blank lines are allowed. Any other line yields a `{line, problem}` ("is not a finding result").
- `findingResultsProblems({ results, ids, changed, headerLines })` returns every problem in line order: `omits finding {id}`, `names unknown finding {id}`, `lists finding {id} twice`, `{id} is still pending`, `{id} applied names no line`, `{id} applied line {n} is unchanged`, `{id} skipped gives no reason`. `changed` is `added ∪ anchors` from `diffLines`, and lines at or above `<!-- verdict:end -->` never count.
- `updateVerdict({ results, snapshot, rejected })` returns `{ verdict, skippedCritical, skippedOptional }`. It gives `FAIL` when a `CRITICAL` finding is skipped and not in `rejected`, else `CONCERNS` when an `OPTIONAL` finding is skipped and not in `rejected`, else `PASS`. A skipped finding in `rejected` counts as handled.

#### [MODIFY] `.bkit/core/engine/commands/workflow/review.ts`

- **Existence Check:** the file exists. `reviewCommand` is at line 338 and `renderOpenArtifact` at line 268.
- `review open --results=<file>` writes `renderResultsStub(snapshot)`: a `# Finding Results` heading, then `` - `{id}` pending `` per snapshot finding in id order, for the same round `--round` selects. The path must resolve inside the checkout. Output gains `results` (the written path).

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

- **Existence Check:** the file exists. `finish` is at line 1489, `readHeader` at 365, `EXIT_INVALID` at 216 and `stepsCommand` near line 2735.
- `finish` handles `plan/plan-apply-review` and `design/design-apply-review` before the agent header loop:
  1. It requires `--finding-results` (exit 2 `needs --finding-results`).
  2. It loads the active run's matching review row: `plan-review` with the same round, `round ?? attempt ?? 1`, or `design-review` round 1.
  3. When `reviewFindings` is an array, it builds `changed` from `diffLines` over `git diff --no-index -U0` between the prior copy and the document. The prior copy is the document's `HEAD` copy when `HEAD` tracks it, else `--prior`, else exit 2.
  4. It runs `findingResultsProblems`. Any problem → `ctx.emit({ reask: { agent, artifact: <results file> }, problem })` and `EXIT_INVALID`, with no row and no commit.
  5. It derives the verdict with `updateVerdict`, using the ids that `deriveFindingStatuses` marks `rejected`.
  6. It rewrites the document's `Verdict:` header line with the derived verdict.
  7. It sets `extras.findingResults` (each `why` scrubbed with `scrubSecrets` and capped at 500 characters) and emits `findingResults`.
  8. On `FAIL`, it logs `[bkit-steps] apply-review FAIL: skipped CRITICAL finding(s) {ids} not rejected by a check`.
  9. With no snapshot, it sets `extras.findingResults = null`, forces `CONCERNS` into the header and logs `[bkit-steps] warning: {step}: no findings snapshot on the review row; finding results unchecked`.
- The results file is added to the step's commit paths.
- `stepsCommand.verbs.finish` declares `--finding-results`, `--prior` and the `findingResults` output.

#### [MODIFY] `.bkit/core/engine/ledgers/status.ts`

- **Existence Check:** `Step` declares `challengeFindings?: unknown` at line 298.
- `Step` gains `findingResults?: unknown`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/summary.ts`

- **Existence Check:** `buildSummary` is at line 534.
- For the `plan` and `design` workflows, `buildSummary` collects `findingResults` entries with `result: "skipped"` from the active run's apply-review rows (latest row per round). It joins each with the review snapshot's `severity` and `title` and the `rejected` status, and renders `## Skipped Findings` (`- \`{id}\` {severity} — {title}: {why}`, with `(rejected by check)` when rejected). With none, the section is omitted.

### Prompts and Workflows (`.bkit/core/`)

#### [MODIFY] `.bkit/core/prompts/bkit-plan-update.md` and `.bkit/core/prompts/bkit-design-update.md`

- **Existence Check:** both files exist. Step 17 (plan) and step 11 (design) set the verdict, and the `Verdict:` output line is at lines 120 and 92.
- A new shared clause in `.bkit/instructions.md` § Clauses covers filling the results file: when the Context names a results file, replace each `pending` entry with `applied: {line numbers of the updated document it changed}` or `skipped: {reason}`, and leave `Verdict: PENDING`.
- The verdict step applies only when an input carries `## Owner answers`. The `Verdict:` output line keeps its tokens, and its bracket says the engine sets it in review rounds.

#### [MODIFY] `.bkit/core/workflows/bkit-plan.md`

- **Existence Check:** Step 6 is at lines 400-446.
- The #1238 `review open` call gains `--results="docs/plans/{YYYYMM}/logs/{FID}/plan-update-results.md"`.
- Both `@bkit-plan-update` invocations add `Update: docs/plans/{YYYYMM}/logs/{FID}/plan-update-results.md`.
- The corrective `plan-check` Context adds "keep the line numbers in `plan-update-results.md` current".
- `steps finish` adds `--finding-results=docs/plans/{YYYYMM}/logs/{FID}/plan-update-results.md --prior=docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md`.

#### [MODIFY] `.bkit/core/workflows/bkit-design.md`

- **Existence Check:** Step 8 is at lines 470-490.
- The #1238 `review open` call gains `--results="docs/plans/{YYYYMM}/logs/{FID}/design-update-results.md"`.
- `@bkit-design-update` adds `Update: docs/plans/{YYYYMM}/logs/{FID}/design-update-results.md`.
- `steps finish` adds `--finding-results=docs/plans/{YYYYMM}/logs/{FID}/design-update-results.md --prior=docs/plans/{YYYYMM}/logs/{FID}/design-v1-draft.md`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| Agent-set `Verdict` in review rounds: step 17 of `.bkit/core/prompts/bkit-plan-update.md` and step 11 of `.bkit/core/prompts/bkit-design-update.md` | `updateVerdict` in `review-findings.ts`, written into the header by `finish` in `steps.ts` | DELETE | In review rounds the agent no longer sets the verdict. The step's wording is rewritten to apply to owner-answer rounds only (Task 6), which still need it (see `Out of Scope`). |

No test file or test case becomes obsolete. The existing `diffLines > reads removed and added lines from -U0 hunk headers` test is updated in place to expect `anchors` (Task 1). Existing `workflow-shape.test.ts` assertions on the update prompts (around lines 2176-2215) keep their strings and are re-run in Tasks 6 and 7.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/knowledge.jsonl` | None. |
| `docs/decisions.jsonl` | Done at plan time: `1156-update-results-log-artifact-engine-sets-verdict`, `1156-applied-lines-checked-by-diff-against-prior-copy`, `1156-skipped-critical-finding-fails-apply-review`. |
| `docs/architecture.md` | None: no new component or file kind. |
| `docs/technology.md` | None. |
| `docs/data-schema.md` | § Checkout records: `findingResults` on `plan-apply-review` / `design-apply-review` `step-done` rows (Task 4). |
| `.bkit/core/.bkit/jsonl.md` | § `finding-check` rows and `challengeFindings` snapshots: a `findingResults` record row (Task 4). |
| `docs/design.md` | None: no UI. |
| `docs/testing.md` | § Key test files: extend the `review-findings.test.ts` and `steps.test.ts` rows, and add `review.test.ts`, `review.integration.test.ts` and `summary.test.ts` coverage notes (Task 8). |
| `docs/observability.md` | § `[bkit-steps]` prefix: the `apply-review FAIL` and `no findings snapshot` patterns (Task 4). |
| `docs/deployments.md` | § Consumer rollback path item 5: older versions ignore `findingResults` (Task 4). |
| `.bkit/core/.bkit/cli.md` | Regenerated by `pnpm cli:sync` for `review open --results` and `steps finish --finding-results` / `--prior` (Tasks 3 and 4). |
| `.bkit/core/.bkit/prompts.md` | Catalog rows for `bkit-plan-update` and `bkit-design-update` (Task 6). |
| `.bkit/core/.bkit/workflows.md` | `/bkit-design` Step 8 and `/bkit-plan` Step 6 rows, and the verdict table rows for the apply-review steps (Task 7). |
| `.bkit/instructions.md` | The new shared clause and `## Local Instructions`, synced by `pnpm instructions:sync` (Task 6). |
| `docs/capabilities.md` | Graph regenerated (Task 8). |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None: no database. | `status.jsonl` rows that carry `findingResults` stay valid for older engines, which ignore the field. |
| **Code** | `git revert {COMMIT}` of the #1156 change, engine and workflows together | Reverting only the engine would leave workflows passing `--finding-results` to an engine that rejects the unknown flag. Revert both, or pin the previous `@cbartens/bkit` version (`docs/deployments.md` § Consumer rollback path). |
| **Risk window** | None: engine, prompts and workflows ship in one package version. | — |

Code-only — `git revert` sufficient.

## Agent Execution Runbook

Integration shape (advice only): one PR for all eight tasks works. A split that fits the review is engine (Group 1) then prompts, workflows and docs (Group 2). Each group passes its own tests.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Engine — finding results, verdict and summary

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Extend `diffLines` with the new-side anchors of pure-removal hunks
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?, § Test first
  - **UPDATE:** `diffLines` in `.bkit/core/engine/commands/workflow/test-blocks.ts`: return `{ removed, added, anchors }`. For each `@@ -a,b +c,0 @@` hunk, add `c` and `c + 1` to `anchors`, dropping `0`.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/test-blocks.test.ts`: update the `diffLines` `toEqual` to include `anchors: [11, 12]`, and add the top-of-file removal case
  - **DONE WHEN:** `diffLines` returns `anchors`, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/test-blocks.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-blocks.test.ts` `diffLines > reads removed and added lines from -U0 hunk headers` fails on the result lacking the "anchors" of the `+11,0` removal hunk — an existing test this task updates
    - `.bkit/core/engine/commands/workflow/test-blocks.test.ts` `diffLines > gives the new-side lines beside a pure removal as anchors` fails on a removal at the top of the file giving no anchor line 1

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Parse and check finding results, and derive the update verdict, in the shared findings engine
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection, § Input validation (strict grammar for the agent-written results file)
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?, § Test first
  - **READ:** `snapshotFindings` in `.bkit/core/engine/commands/workflow/review-findings.ts`: snapshot entry shape and severities
  - **READ:** `deriveFindingStatuses` in `.bkit/core/engine/commands/workflow/review-findings.ts`: how a `rejected` status is derived from `finding-check` rows
  - **UPDATE:** `reviewVerdict` in `.bkit/core/engine/commands/workflow/review-findings.ts`: add `parseFindingResults`, `findingResultsProblems` and `updateVerdict` beside it, with the messages and rules in `Architecture & Component Changes`. The module stays pure: no file or git I/O.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review-findings.test.ts`: add a `describe("update finding results")` block with the tests below
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the three functions are exported from `review-findings.ts`, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/review-findings.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `update finding results > parses applied line lists and ranges and skipped reasons` fails on `parseFindingResults` not expanding `150-153` into the lines of `P1-1` or dropping the skipped reason
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `update finding results > refuses a results line that is not a finding entry` fails on a stray line passing without "is not a finding result"
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `update finding results > refuses results that omit a snapshot id` fails on a missing id passing without "omits finding P1-2"
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `update finding results > refuses an unknown or duplicate id` fails on extra ids passing without "names unknown finding P9-1" or "lists finding P1-1 twice"
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `update finding results > refuses an entry still pending` fails on a `pending` entry passing without "P1-1 is still pending"
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `update finding results > refuses an applied entry with no line` fails on an empty applied list passing without "P1-1 applied names no line"
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `update finding results > refuses an applied line the diff did not change or that sits in the verdict header` fails on an unchanged or header line passing without "P1-1 applied line 40 is unchanged"
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `update finding results > refuses a skipped entry with no reason` fails on an empty reason passing without "P1-2 skipped gives no reason"
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `update finding results > derives FAIL from a skipped CRITICAL no check rejected and no FAIL once a check rejected it` fails on `updateVerdict` giving `PASS` with `P1-2` in "skippedCritical", or `FAIL` after `P1-2` is rejected
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `update finding results > derives CONCERNS from a skipped OPTIONAL and PASS when every finding is applied` fails on `updateVerdict` giving `PASS` with a skipped `OPTIONAL` or `CONCERNS` with none skipped

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Seed the results file from the findings snapshot with `bkit review open --results`
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Docs (CLI spec text synced into `.bkit/core/.bkit/cli.md`)
  - **READ:** `docs/security.md`: § Input validation (path containment, as for `--evidence-file`)
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?, § Test first
  - **READ:** `renderOpenArtifact` in `.bkit/core/engine/commands/workflow/review.ts`: how the open artifact is rendered from the snapshot
  - **UPDATE:** `reviewCommand` in `.bkit/core/engine/commands/workflow/review.ts`: add `--results=<file>` to the `open` verb. Write `renderResultsStub(snapshot)` for the selected round after the path containment check, and add `results` to the verb's `output`.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate with `pnpm cli:sync` (never hand-edit inside `<!-- cli:start -->` … `<!-- cli:end -->`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.test.ts`: add the seed test below
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `bkit review open --results` writes one `pending` entry per snapshot id, `pnpm cli:sync` leaves `.bkit/core/.bkit/cli.md` unchanged, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/tools/cli-doc.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open --results seeds one pending entry per snapshot finding id` fails on the written file missing the "- `P1-2` pending" entry for a snapshot that holds `P1-2`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Check finding results and set the verdict in `bkit steps finish` for `plan-apply-review` and `design-apply-review`
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Docs (CLI spec text and doc rows)
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection, § Input validation
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?, § Test first
  - **READ:** `readHeader` in `.bkit/core/engine/commands/workflow/steps.ts`: the header the agent loop reads after the engine writes the verdict
  - **READ:** `runGit` in `.bkit/core/engine/commands/lib.ts`: `ok` is false when `git diff --no-index` exits 1 on differences
  - **READ:** `scrubSecrets` in `.bkit/core/engine/commands/workflow/workflows.ts`: secret scrubbing for the stored `why`
  - **UPDATE:** `finish` in `.bkit/core/engine/commands/workflow/steps.ts`: add the apply-review branch in `Architecture & Component Changes` before the agent header loop, and add the results file to the commit paths
  - **UPDATE:** `stepsCommand` in `.bkit/core/engine/commands/workflow/steps.ts`: declare `--finding-results`, `--prior` and the `findingResults` output on `finish`
  - **UPDATE:** `Step` in `.bkit/core/engine/ledgers/status.ts`: add `findingResults?: unknown`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate with `pnpm cli:sync`
  - **UPDATE:** `docs/data-schema.md`: § Checkout records — `findingResults` on `plan-apply-review` and `design-apply-review` `step-done` rows
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: add a `findingResults` row to the `finding-check` rows and `challengeFindings` snapshots table (fields, `null` meaning, scrubbing and cap)
  - **UPDATE:** `docs/observability.md`: § `[bkit-steps]` prefix — the `apply-review FAIL: skipped CRITICAL finding(s)` and `no findings snapshot on the review row` patterns
  - **UPDATE:** `docs/deployments.md`: § Consumer rollback path item 5 — older versions ignore `findingResults`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: add a `describe("steps finish update finding results")` block with the tests below, built like `describe("steps finish build-challenge shared findings")`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.integration.test.ts`: add the end-to-end CLI test below
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** `bkit steps finish` refuses bad results with exit 6 and a `reask`, writes the derived verdict into the document header and `findingResults` onto the row, `pnpm cli:sync` leaves `.bkit/core/.bkit/cli.md` unchanged, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/review.integration.test.ts .bkit/core/engine/tools/cli-doc.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish update finding results > refuses plan-apply-review results that omit an id and re-asks bkit-plan-update` fails on `finish` writing a row instead of exiting 6 with a `reask` whose problem says "omits finding P1-2"
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish update finding results > writes the engine verdict over the agent header and records findingResults` fails on the row and header keeping the agent's `PASS` when the `CRITICAL` `P1-2` is skipped, or on the row lacking "findingResults"
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish update finding results > design-apply-review checks applied lines against the --prior draft` fails on an applied line equal in `design-v1-draft.md` and `design-v2-reviewed.md` passing without "D1-1 applied line 12 is unchanged"
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish update finding results > plan round 2 checks applied lines against the HEAD copy` fails on round 2 diffing against `--prior` and refusing a line changed since the round-1 commit
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish update finding results > refuses an apply-review step without --finding-results` fails on `finish` writing a row instead of exiting 2 with "needs --finding-results"
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish update finding results > gives CONCERNS and a warning when the review row has no findings snapshot` fails on `finish` giving the agent's verdict or logging no "no findings snapshot on the review row"
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `plan apply-review sets the verdict and findingResults from a real review snapshot` fails on the real CLI flow (`steps finish` for `plan-review`, `review open --results`, filled results, `steps finish` for `plan-apply-review`) leaving the header `PENDING` or the row without `findingResults`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** List skipped findings with their reasons in the plan and design run summary
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?, § Test first
  - **READ:** `RESOLVED_BY` in `.bkit/core/engine/commands/workflow/summary.ts`: an apply-review `PASS` resolves its review row, so the engine verdict is what resolves it
  - **READ:** `RejectedSummaryItem` in `.bkit/core/engine/commands/workflow/summary-findings.ts`: the build-challenge rejected-findings item shape to mirror
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: render `## Skipped Findings` for the plan and design workflows from the active run's apply-review `findingResults`, joined with the review snapshot's severity and title and marked `(rejected by check)` when rejected. Omit the section when nothing was skipped.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: add the tests below
  - **DEPENDS ON:** 4
  - **DONE WHEN:** a plan or design summary with skipped findings shows `## Skipped Findings`, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/summary.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > lists skipped plan findings with their reasons under Skipped Findings` fails on the summary lacking "## Skipped Findings" or the skipped `P1-3` reason
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > marks a skipped design finding that a check rejected` fails on the `D1-2` line lacking "(rejected by check)"

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Prompts, workflows, docs and rebuild

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Update both update prompts to fill the results file and leave the verdict to the engine in review rounds
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Prompts Only, § Before You Save
  - **READ:** `docs/testing.md`: § Authoring rule test coverage
  - **UPDATE:** `.bkit/instructions.md`: add one shared clause in § Clauses for filling the results file (replace each `pending` entry with `applied: {lines}` or `skipped: {reason}`, use line numbers of the updated document, and leave `Verdict: PENDING`). Scope the verdict step to inputs carrying `## Owner answers`, and update `## Local Instructions`. Run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, then `pnpm instructions:sync`.
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-update.md`: apply the shared clause, scope step 17 to owner-answer rounds, and change the `Verdict:` output line's bracket to say `bkit steps finish` sets it in review rounds
  - **UPDATE:** `.bkit/core/prompts/bkit-design-update.md`: apply the shared clause, scope step 11 to owner-answer rounds, and change the `Verdict:` output line's bracket the same way
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: update the catalog rows for `bkit-plan-update` and `bkit-design-update`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add the two prompt-contract tests below
  - **DEPENDS ON:** 3, 4
  - **DONE WHEN:** both prompts follow `.bkit/core/.bkit/authoring.md`, and `pnpm bkit:test:file .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/tools/instructions-sources.test.ts .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan and design update prompts fill the finding results file with one applied or skipped entry per id` fails on either prompt lacking the "applied: {lines}" and "skipped: {reason}" entry shape
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan and design update prompts leave Verdict PENDING in review rounds and set it only in owner-answer rounds` fails on either prompt still setting `Verdict` without the "## Owner answers" condition

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Wire the results file into `/bkit-plan` Step 6 and `/bkit-design` Step 8
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Workflows Only, § Before You Save
  - **READ:** `docs/testing.md`: § Authoring rule test coverage
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: in Step 6, add `--results="docs/plans/{YYYYMM}/logs/{FID}/plan-update-results.md"` to the `review open` call, add `Update: docs/plans/{YYYYMM}/logs/{FID}/plan-update-results.md` to both `@bkit-plan-update` invocations, add "keep the line numbers in `plan-update-results.md` current" to the corrective `plan-check` Context, and add `--finding-results=docs/plans/{YYYYMM}/logs/{FID}/plan-update-results.md --prior=docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md` to `steps finish`
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: in Step 8, add `--results="docs/plans/{YYYYMM}/logs/{FID}/design-update-results.md"` to the `review open` call, add `Update: docs/plans/{YYYYMM}/logs/{FID}/design-update-results.md` to `@bkit-design-update`, and add `--finding-results=docs/plans/{YYYYMM}/logs/{FID}/design-update-results.md --prior=docs/plans/{YYYYMM}/logs/{FID}/design-v1-draft.md` to `steps finish`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the `/bkit-design` Step 8 and `/bkit-plan` Step 6 rows, and the verdict table rows for `design-apply-review` and `plan-apply-review` (the engine sets the verdict from finding results)
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: regenerate after reviewing the rendered diff, with `pnpm exec vitest run .bkit/core/engine/render/trackers.test.ts -u`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: regenerate the same way
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add the three workflow tests below
  - **DEPENDS ON:** 3, 4, 6
  - **DONE WHEN:** both workflows follow `.bkit/core/.bkit/authoring.md`, and `pnpm bkit:test:file .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/render/trackers.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-plan.md Step 6 seeds plan-update-results.md and passes it to the update agent and to steps finish` fails on Step 6 lacking "--finding-results=docs/plans/{YYYYMM}/logs/{FID}/plan-update-results.md" or the `review open --results` seed
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-plan.md Step 6 corrective plan-check pass keeps the finding results line numbers current` fails on the corrective Context lacking "keep the line numbers in `plan-update-results.md` current"
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-design.md Step 8 seeds design-update-results.md and passes --finding-results and --prior to steps finish` fails on Step 8 lacking "--prior=docs/plans/{YYYYMM}/logs/{FID}/design-v1-draft.md"

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Update the test docs, rebuild `dist/`, re-render mirrors, refresh the capability graph, check word ceilings and dogfood
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Docs, § Before You Save
  - **READ:** `docs/architecture.md`: § File placement (build output and install mirrors)
  - **READ:** `docs/technology.md`: § Stack (build)
  - **READ:** `docs/security.md`: § Word ceiling update (the owner raises ceilings, never an agent)
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: current ceilings (read only, never edited)
  - **UPDATE:** `docs/testing.md`: § Key test files — extend the `review-findings.test.ts` and `steps.test.ts` rows, and note the `review.test.ts`, `review.integration.test.ts` and `summary.test.ts` coverage
  - **UPDATE:** `docs/capabilities.md`: refresh from the worktree with `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check`
  - **DEPENDS ON:** 5, 6, 7
  - **DONE WHEN:**
    - `pnpm build` succeeds and `dist/` is rebuilt.
    - `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders the mirrors, and `bkit check` and `pnpm bkit:check:dist` pass.
    - `pnpm bkit:graph:check` passes.
    - `pnpm bkit:test:file .bkit/core/engine/tools/cli-doc.test.ts .bkit/core/engine/audits/workflows/catalog-parity.test.ts` passes.
    - `pnpm bkit:text:ceiling check` passes, or on an overrun the task stops and reports the measured overrun per folder for the owner's `pnpm bkit:text:ceiling update --reason "<why>"`.
    - A fresh scratch consumer run (`node dist/cli.js install --all`, then `node dist/cli.js check`) shows the updated `bkit-plan-update` and `bkit-design-update` agents and `bkit-plan.md` / `bkit-design.md` mirrors on disk.
  - **TEST FIRST:** n/a — docs, generated mirrors, `dist/` rebuild, graph refresh, ceiling check and dogfood; behaviour tests are in Tasks 1-7

<!-- bkit:task 8 end -->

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
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass. This includes the `workflow-shape.test.ts` update-prompt assertions, `instructions*.test.ts`, `verdict-vocabulary.test.ts` and the render snapshots.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** the two `[bkit-steps]` lines are logged as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `bkit check` pass.
- [ ] **Test Synchronization:** the existing `workflow-shape.test.ts` assertions on `bkit-plan.md` Step 6 and the update prompts (around lines 2176-2215) still pass, and the `bkit-plan.none.txt` / `bkit-design.none.txt` render snapshots match after review.
- [ ] **Build Configuration:** `tsconfig.json` keeps `*.test.ts` out of `dist/`, and `pnpm bkit:check:dist` passes.
- [ ] **Unit (`.bkit/core/engine/commands/workflow/review-findings.test.ts`, `steps.test.ts`, `review.test.ts`, `summary.test.ts`, `test-blocks.test.ts`):** the Task 1-5 rows of the `Derived Test Matrix`. `steps.test.ts` uses a real temporary git checkout.
- [ ] **Integration (`.bkit/core/engine/commands/workflow/review.integration.test.ts`):** the full CLI flow from a review snapshot to an apply-review row against a temporary consumer filesystem, with no mocks at the git or file boundary.
- [ ] **Static (`.bkit/core/engine/audits/workflows/workflow-shape.test.ts`):** the Task 6-7 prompt and workflow contract rows.
- [ ] **Apply local migrations:** not applicable: no database.
- [ ] **Run all tests:** `pnpm test` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Run `/bkit-plan` on a small issue in a scratch consumer. After Step 6, open `docs/plans/{YYYYMM}/logs/{FID}/plan-update-results.md` and check that every id from `plan-review-open.md` reads `applied` or `skipped`.
- [ ] **Step 2:** In that run's `status.jsonl`, check that the `plan-apply-review` `step-done` row carries `findingResults`, and that `plan-v2-reviewed.md`'s `Verdict:` matches the row's `verdict`.
- [ ] **Step 3:** Open the run's `summary.md` and check that `## Skipped Findings` lists each skipped id with its reason, or is absent when nothing was skipped.
- [ ] **Step 4:** Run `/bkit-design` on a small idea and repeat Steps 1-3 with `design-update-results.md` and the `design-apply-review` row.
