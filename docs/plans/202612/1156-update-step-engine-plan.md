<!-- bkit:anchor
baseSha: 028a97089c9bfe87fbcfb2003ff0e20e8aab2b8e
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: CONCERNS
<!-- verdict:end -->

# Update Step: Engine Judges Each Review Finding Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

In `/bkit-design` Step 8 and `/bkit-plan` Step 6, the update agent (`@bkit-design-update`, `@bkit-plan-update`) applies the reviewers' findings and then sets its own `Verdict`. `bkit-design-update.md:94` and `bkit-plan-update.md:122` define `PASS` as "every `CRITICAL` item applied, and no `OPTIONAL` item skipped", so the agent that did the work also grades it, and nothing records what happened to each finding. Issue #1156 (from finding Q1 of the #1012 audit) reports that the update step said `PASS` in 10 of 12 audited runs while the reviewers raised concerns in 11. The self-set `PASS` matters: `RESOLVED_BY` in `.bkit/core/engine/commands/workflow/summary.ts` clears a failed `plan-review` or `design-review` once the later apply-review step passes.

This plan makes the engine the judge:

- `bkit review open --results` seeds a results file with one `pending` entry per finding id. The ids come from the `reviewFindings` snapshot that #1238 added to the review step's `step-done` row.
- The update agent replaces each entry with `applied: {lines}` or `skipped: {reason}`.
- `bkit steps finish` refuses an incomplete or unprovable list. It checks applied lines against a `git diff -U0` of the updated document, derives `PASS` / `CONCERNS` / `FAIL`, writes that verdict into the document header and records a `findingResults` array on the `step-done` row.
- `bkit workflows summary` lists the skipped findings with their reasons.

Sources:

- `Narrative` and the first four `Success Criteria` are taken word for word from the issue's `Outcome` and `Success criteria` fields (`plan-input-1.md`). The fifth criterion is the one added to the issue on 2026-12-21, after that input was written. The issue has no `Narrative` heading.
- No design document and no earlier plan exist for #1156. `docs/plans/202612/1156-update-step-engine-plan.md` is absent.
- #1238 delivers the engine-given finding ids (`P{round}-{n}` for plan, `D1-{n}` for design). It is merged (`d32046c35`).
- This plan implements the open deferral `883-oos-update-steps-applied-check` and fixes the open failure `plan-update-stub-keeps-prior-verdict-header` (Success Criterion 5).

**Related Issues:**

- #1012 — Project goals audit (open) — https://github.com/cbartens/bkit/issues/1012
- #1082 — Area: Workflow reviews, gates and checks (open) — https://github.com/cbartens/bkit/issues/1082
- #1000 — Build: one engine command decides each fix-loop round (open) — https://github.com/cbartens/bkit/issues/1000
- #1013 — Tests in workflows: engine reads the verdict and routes the round (open) — https://github.com/cbartens/bkit/issues/1013
- #883 — Validate findings and make review converge (closed) — https://github.com/cbartens/bkit/issues/883
- #1237 — Shared findings engine and build challenge validation (883) (closed) — https://github.com/cbartens/bkit/issues/1237
- #1238 — Plan and design reviews on shared findings engine (883) (closed) — https://github.com/cbartens/bkit/issues/1238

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
- The seed step of `bkit-plan-update.md:82` passes `--strip-header` to `bkit steps stub`, so a new plan version no longer copies the prior version's old `Verdict:` line and `<!-- verdict:end -->` marker into its body and from there into the canonical plan. A header-less v1 stays intact; `bkit-design-update.md:60` gets the same flag if its prior versions carry a header (failure `plan-update-stub-keeps-prior-verdict-header`).

### Process Sketch

- **WHEN** `@bkit-plan-update` seeds a new plan version **→ THEN** `bkit steps stub --strip-header` drops the prior version's own verdict header, so the new file holds one header only.
- **WHEN** an apply-review step starts **→ THEN** `bkit review open --results` writes `plan-update-results.md` (or `design-update-results.md`) with one `pending` entry for every id in the review step's `reviewFindings` snapshot.
- **WHEN** the update agent finishes **→ THEN** each entry reads `applied: {lines}` or `skipped: {reason}`, and the agent leaves `Verdict: PENDING` in the updated document.
- **WHEN** `bkit steps finish` runs with `--finding-results` **→ THEN** it writes the derived verdict into the document header and a `findingResults` array onto the `step-done` row.
- **IF** an id is missing, unknown, duplicated or still `pending`, an applied entry names no line or an unchanged line, or a skipped entry has no reason **→ THEN** `steps finish` exits 6 with a `reask` to the update agent and writes no row.
- **IF** a `CRITICAL` finding is skipped and no `finding-check` row rejected it **→ THEN** the verdict is `FAIL` and the workflow takes its Failure Path. **IF** any other finding is skipped (an `OPTIONAL` one, or one a check rejected) **→ THEN** the verdict is `CONCERNS`. **IF** every finding is applied **→ THEN** the verdict is `PASS`.
- **WHEN** `bkit workflows summary` builds the plan or design summary **→ THEN** a `## Skipped Findings` section lists each skipped id with its severity, title and reason.

### Concrete Example

**Setup:** The owner runs `/bkit-plan` on an issue. Review round 1 wrote a `plan-review` `step-done` row whose `reviewFindings` snapshot holds `P1-1` (`CRITICAL`), `P1-2` (`CRITICAL`) and `P1-3` (`OPTIONAL`). `bkit review check` rejected none of them.

**Steps:**

1. Step 6 runs `bkit review open --step=plan-review --round=1 ... --results=docs/plans/{YYYYMM}/logs/{FID}/plan-update-results.md` → the system writes three lines: ``- `P1-1` pending``, ``- `P1-2` pending``, ``- `P1-3` pending``.
2. `@bkit-plan-update` edits `plan-v2-reviewed.md` and fills the results: ``- `P1-1` applied: 142, 150-153``, ``- `P1-2` applied: 210``, ``- `P1-3` skipped: the plan already caps this in TASK 4's DONE WHEN``. It leaves `Verdict: PENDING` → no verdict is set yet.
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
| An applied entry names a line inside the verdict header: lines 1-2 (the `Verdict:` line and the first `<!-- verdict:end -->`) or the blank line 3 after them | Exit 6 with a `reask`. Header lines never count as changed, including an anchor that a top-of-body edit puts on line 3. |
| The prior plan version carries its own verdict header, as `docs/plans/202612/logs/952-stats-split-build/plan-v1-draft.md` does | The seed step passes `--strip-header`, so the new version holds one `Verdict:` line and one `<!-- verdict:end -->`. A prior version with no header is copied whole. |
| The document body still holds a stray second `Verdict:` line and `<!-- verdict:end -->` (a design seeded from a version with a header, or a file seeded before Task 7) | Only the first `<!-- verdict:end -->` ends the header. Changed body lines below the stray marker still count, and `steps finish` rewrites only the first `Verdict:` line. |
| A skipped entry gives no reason | Exit 6 with a `reask` (`P1-2 skipped gives no reason`). |
| A line in the results file is neither a heading, a blank line nor a finding entry | Exit 6 with a `reask` (`is not a finding result`). |
| A fix only removes text | The new-side lines next to the removal (`diffLines` anchors) count as changed, so `applied: {anchor}` passes. |
| A `CRITICAL` finding lost a conflict to stricter wording | The agent lists it as `applied` with the lines of the stricter wording, as today's `update-verdict-pass` clause counts it applied. |
| A `CRITICAL` finding is skipped, and a `finding-check` row rejected it | It counts as handled, so the verdict is `CONCERNS`: not `FAIL` (#1238 rejected-finding rule), and not `PASS` (Success Criterion 3). The entry on the row records `rejected: true`. |
| An `OPTIONAL` finding is skipped, and a `finding-check` row rejected it | The verdict is `CONCERNS`, and the entry records `rejected: true`. |
| A `CRITICAL` finding is skipped, and no check rejected it | The verdict is `FAIL`, and `[bkit-steps]` logs the skipped ids. |
| A `CRITICAL` finding is skipped, and its derived status is `accepted`, or its `rejected` check's evidence went stale (`checkStaleEvidence`) | It does not count as rejected, so the verdict is `FAIL`, as `review open` shows the same finding as still open. |
| Only `OPTIONAL` findings are skipped | The verdict is `CONCERNS`. |
| Every finding is applied | The verdict is `PASS`. It is the only case that gives `PASS`. |
| A design-spike `FAIL` and an engine `CONCERNS` on `design-apply-review` | The spike stays unresolved in the summary, as today: the spike rule in `summary.ts` accepts only a `design-apply-review` `PASS`. |
| The agent wrote its own verdict into the header in a review round | `steps finish` overwrites it with the derived verdict. |
| The matching review row has no `reviewFindings` snapshot (`null` after a parse failure, or a run that started before #1238) | The id checks are skipped, `findingResults` is `null`, the verdict is `CONCERNS`, and `[bkit-steps]` logs a warning (Q3). |
| The `plan-check` corrective pass moves lines after the results were written | The corrective invocation names `plan-update-results.md` under `Update`, and its Context tells the agent to keep the results' line numbers current. A stale number is refused at `steps finish` with a `reask`. |
| Plan round 2 edits `plan-v2-reviewed.md` in place | Plan round 1 and design diff against `--prior`. Plan round 2 and later diff against the document's `HEAD` copy, and only when this run's rows (`activeRunRows`) hold a `plan-apply-review` `step-done` row for an earlier round, whose finish committed that copy. |
| A rerun of `/bkit-plan` or `/bkit-design` on the same FID, where `HEAD` already tracks the earlier run's `plan-v2-reviewed.md` or `design-v2-reviewed.md` | Round 1 and design still diff against `--prior`, never against the earlier run's `HEAD` copy. |
| `--finding-results` is missing on `plan-apply-review` or `design-apply-review` | `steps finish` exits 2 (`needs --finding-results`). |
| Plan round 1 or design gets no `--prior`, or a later plan round finds no earlier-round `plan-apply-review` row in this run | `steps finish` exits 2 and names the missing prior copy. |
| `--finding-results` or `--prior` resolves outside the checkout | `steps finish` exits 2 and names the path, as for `--artifact` (`artifactProblem`). |
| `review open --results` names a path outside the checkout | `review open` refuses it and writes no file. |
| A skip reason is longer than 500 characters or holds a secret | The `why` stored on the row is secret-scrubbed with `scrubSecrets` and capped at 500 characters, as `finding-check` `why` is. |
| An owner-answer round runs the update agent | The agent still sets the verdict, because its Context names no results file. This case is out of scope (see `Out of Scope`). |
| The plan close path's corrective `plan-check` pass (`bkit-plan.md` close path) runs `@bkit-plan-update` with no results file | The agent sets the verdict, so the canonical `{FID}-plan.md` never lands with `Verdict: PENDING`. |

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
| An applied line that the diff did not change, or that sits in the verdict header (lines 1-3 up to the first marker), is refused, while a body line below a stray second marker still counts | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 2 |
| A skipped entry with no reason is refused | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 2 |
| A skipped `CRITICAL` finding no check rejected gives `FAIL`, an `accepted` status included, and gives `CONCERNS` once a check rejected it (Success Criterion 3) | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 2 |
| A skipped `OPTIONAL` finding, rejected or not, gives `CONCERNS`, and only all applied gives `PASS` | Unit | `.bkit/core/engine/commands/workflow/review-findings.test.ts` | 2 |
| `review open --results` seeds one `pending` entry per engine-given snapshot id of the requested round only (Success Criterion 1) | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 3 |
| `review open --results` refuses a path outside the checkout | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 3 |
| `steps finish` refuses a `plan-apply-review` result with a missing id and re-asks `bkit-plan-update`, writing no row | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `steps finish` refuses an apply-review step without `--finding-results` | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `steps finish` refuses `--finding-results` or `--prior` outside the checkout | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `design-apply-review` checks applied lines against the `--prior` draft | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| Plan round 2 checks applied lines against the `HEAD` copy that this run's round-1 `plan-apply-review` finish committed | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| A plan rerun's round 1 diffs against `--prior` although `HEAD` tracks an earlier run's `plan-v2-reviewed.md` | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| A design rerun diffs against `--prior` although `HEAD` tracks an earlier run's `design-v2-reviewed.md` | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `steps finish` exits 2 and names the missing prior copy when none applies | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `steps finish` writes the derived verdict over the agent's header, records `findingResults` and commits the results file (Success Criterion 3) | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 5 |
| A review row with no findings snapshot gives `CONCERNS` and a `[bkit-steps]` warning | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 5 |
| The stored `why` is secret-scrubbed and capped at 500 characters | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 5 |
| `steps finish` counts a check-rejected skip as handled (`rejected: true` on the entry) but not one whose evidence went stale, and logs the `apply-review FAIL` line | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 5 |
| End to end through the real CLI in a temp consumer checkout: review snapshot → `review open --results` → agent-filled results → `steps finish` writes the header verdict and `findingResults` | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 5 |
| The plan summary lists skipped findings with their reasons under `## Skipped Findings` (Success Criterion 4) | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 6 |
| The design summary marks a skipped finding that a check rejected, and a design-spike `FAIL` stays unresolved after an engine `CONCERNS` | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 6 |
| Both update prompts fill the results file with one applied or skipped entry per id | Static | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| Both update prompts leave `Verdict: PENDING` when the Context names a results file, and set it otherwise | Static | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| The plan close path's corrective `@bkit-plan-update` pass names no results file, so the prompt sets the verdict | Static | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| The plan update prompt's seed step passes `--strip-header` to `bkit steps stub` (Success Criterion 5) | Static | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| `bkit-plan.md` Step 6 seeds `plan-update-results.md` and passes it to `@bkit-plan-update` and to `steps finish` with `--prior` | Static | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 8 |
| `bkit-plan.md` Step 6's corrective `plan-check` invocation names `plan-update-results.md` under `Update` and its Context keeps the results' line numbers current | Static | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 8 |
| `bkit-design.md` Step 8 seeds `design-update-results.md` and passes `--finding-results` and `--prior` to `steps finish` | Static | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 8 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**Breaking change:** `bkit steps finish --workflow=plan --step=plan-apply-review` and `--workflow=design --step=design-apply-review` refuse a call without `--finding-results` (exit 2). The only callers are the shipped `bkit-plan.md` Step 6 and `bkit-design.md` Step 8, which this plan updates in the same change. `bkit upgrade` ships the engine and the workflows together. A consumer who pins an older engine keeps the older workflows, and older engines ignore the new `findingResults` row field.

**Agent-visible behaviour change:** When the Context names a results file (the review rounds), the update agents no longer set `Verdict`, because `steps finish` sets it. With no results file named (owner-answer rounds and the plan close path's corrective pass), they set it as today. The `set-verdict`, `update-verdict-pass`, `update-verdict-concerns` and `update-verdict-fail` clauses in `.bkit/instructions.md` keep their text.

**New names:**

<!-- prettier-ignore -->
| Kind | Name | Where |
| --- | --- | --- |
| CLI flag | `--finding-results=<file>` | `bkit steps finish`, required for `plan-apply-review` and `design-apply-review` |
| CLI flag | `--prior=<file>` | `bkit steps finish`: the copy to diff against in plan round 1 and in design; a later plan round diffs against the `HEAD` copy its earlier-round `plan-apply-review` row committed |
| CLI flag | `--results=<file>` | `bkit review open`: seeds the results file |
| Log artifact | `plan-update-results.md`, `design-update-results.md` | `docs/plans/{YYYYMM}/logs/{FID}/` |
| Status row field | `findingResults: [{id, result: "applied"\|"skipped", lines?, why?, rejected?}] \| null` | `plan-apply-review` and `design-apply-review` `step-done` rows (`why` follows the #1193 free-text field name) |
| Output field | `findingResults` | `bkit steps finish` JSON output |
| Summary heading | `## Skipped Findings` | plan and design `summary.md` |
| Functions | `parseFindingResults`, `findingResultsProblems`, `updateVerdict` | `.bkit/core/engine/commands/workflow/review-findings.ts` |
| Function | `renderResultsStub` | `.bkit/core/engine/commands/workflow/review.ts` |
| Return field | `anchors` | `diffLines` in `.bkit/core/engine/commands/workflow/test-blocks.ts` |

**Sensitive-file changes:** None. The plan edits no CI workflow, hook, guard, secret or release file. `scripts/gate/bkit-text-ceiling.json` is never edited by hand. A ceiling raise needs the owner's yes in chat before `pnpm bkit:text:ceiling update` writes it (Task 9).

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption [check this first]:** #1238 is merged (`d32046c35`), and `dev` keeps what it added: `reviewFindings` snapshots with ids `P{round}-{n}` and `D1-{n}` and a `round` field on `plan-review` and `design-review` `step-done` rows, and `bkit review open` runs (writing `plan-review-open.md` and `design-review-open.md`) in `bkit-plan.md` Step 6 and `bkit-design.md` Step 8. → If a later change renames these or drops the snapshot, Tasks 3, 4, 5 and 8 have no ids to seed or check, and the build stops at Gate 1 until this plan is updated.
- **Assumption [check this first]:** The update agent can see, through its `Read` tool, the line numbers that `git diff -U0` reports for the updated document. Both count from the top of the file, including the verdict header that `steps stub` adds: the `Verdict:` line (line 1), `<!-- verdict:end -->` (line 2) and a blank line 3. → If an agent counts lines in a different way, a correct `applied` entry is refused as "unchanged". The `reask` absorbs one mistake. Repeated refusals would show up as Failure Path runs.
- **Assumption:** The `plan-check` corrective pass (Step 6 sub-step 5) edits few lines, so the corrective agent, which gets `plan-update-results.md` under `Update`, can keep the results' line numbers current when told to. → If it cannot, `steps finish` refuses with a `reask`, and a second refusal takes the Failure Path.
- **Assumption:** The prompt and workflow wording fits the word ceilings in `scripts/gate/bkit-text-ceiling.json`, or the owner approves a raise. → If the check fails, Task 9 stops and reports the measured overrun. The first `pnpm bkit:text:ceiling update` writes nothing and prints the old and new counts. The command it prints runs only after the owner's yes in chat (`docs/security.md` § Word ceiling update).
- **Agent's default:** `--strip-header` goes into `bkit-plan-update.md` only. Success Criterion 5 asks for it in `bkit-design-update.md` only "if its prior versions carry a header", and none of the 23 tracked `design-v1-draft.md` files does, while 2 of the 81 tracked `plan-v1-draft.md` files do. → If a design draft ever carries a header, the first-marker rule in `Edge Cases` still keeps the engine's verdict correct, and the flag is a one-word addition at `bkit-design-update.md:60`.
- **Q1 — What verdict a skipped must-fix finding gives:** When the update agent skips a must-fix (`CRITICAL`) finding that no check rejected, the engine must choose between stopping the run and letting it continue with a warning. → The owner decides at Gate 1.
  - A) `FAIL`: the run takes the Failure Path and the owner reruns or fixes it — this keeps today's prompt rule (`update-verdict-fail`) and stops a known-unfixed `CRITICAL` before Gate 1, but it ends some runs that an owner answer could have settled.
  - B) `CONCERNS`: the run continues to Gate 1, and the summary lists the skipped `CRITICAL` — fewer stopped runs, but a plan with a known-unfixed `CRITICAL` reaches the owner as a passing step.
  - Recommended: A) `FAIL` — `Decision order` step 2: today's prompt rule and the issue's criterion ("A skipped `CRITICAL` finding can't produce PASS") point that way, and a skipped `CRITICAL` that the agent judged a reviewer error should go through `bkit review check` as `rejected` instead (recorded in decision `1156-skipped-critical-finding-fails-apply-review`).
  - Default if unanswered: the plan assumes A.
- **Q2 — Where the reason for skipping a rejected finding is written:** The shared review-findings change that lands first tells the update agent to record each rejected finding's reason in the updated plan or design (#1238). This plan also writes every skip reason into the results file and onto the status row, so with both the same reason sits in two places. → The owner decides at Gate 1, because #1238's rule is an owner-confirmed decision.
  - A) Keep both: the updated document and the results file hold the reason — no change to #1238's confirmed wording, but each later reader of the plan pays tokens for a reason the summary already shows.
  - B) Results file only: the update prompts drop the in-document note for rejected findings — one home per fact and fewer tokens for build agents, but it departs from an owner-confirmed #1238 decision. Task 7 then also removes that note and names #1238's `workflow-shape.test.ts` assertion on the update prompts on its own `TEST FIRST`.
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
| Fold the second `-U0` hunk parser, `addedLines` (`.bkit/core/engine/tools/grammar-density.ts:85`), into `diffLines` | `Exempt`: a refactor of a tool this plan does not touch; #1156 needs only the `anchors` extension (deferral `1156-oos-fold-addedlines-into-difflines`). | A separate refactor issue for a human to file |
| The `related-deferrals.md` fold for the reviewers read `None.` while `docs/deferrals.jsonl` holds rows this plan names (`883-oos-update-steps-applied-check`, `1156-oos-build-fix-loop-update-check`, `1156-oos-owner-answer-rounds-engine-verdict`) | `Exempt`: a `fetch-context` or `bkit ledgers query` defect outside the update step (deferral `1156-oos-fetch-context-deferrals-fold-incomplete`). | An issue for a human to file against the plan context fetch |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| A second `-U0` hunk parser, `addedLines` in `.bkit/core/engine/tools/grammar-density.ts:85`, duplicates `diffLines` | In-repo search for this plan | Task 1 (`diffLines`) | Keep separate. Folding it into `diffLines` is a refactor outside #1156 that a human can file; recorded as `Exempt` in `Out of Scope`. |
| Neither apply-review call lists `plan-input-{RUN}.md` in `Read`, so issue `Out of Scope` items cannot be copied word for word | `docs/deferrals.jsonl` `1178-plans-carry-issue-challenge-low-bkit-core-workflows-bkit-plan-md-409` (OPEN) | Task 8 (`bkit-plan.md` Step 6 Context) | Needs a human decision. It touches the same Read list but adds no part of the #1156 Outcome. |
| Owner-answer rounds write no decision rows per answer | `docs/deferrals.jsonl` `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-53-375f44bb` | The owner-answer exclusion above | Keep deferred. It pairs with `1156-oos-owner-answer-rounds-engine-verdict`. |
| Word ceilings near their limit for prompts and workflows | `docs/deferrals.jsonl` `1151-rules-say-workflow-challenge-low-scripts-gate-bkit-text-ceiling-json-3`, `885-necessity-simplicity-across-challenge-low-scripts-gate-bkit-text-ceiling-json-3-5156a5a4` | Tasks 7-9 (prompt and workflow wording) | Keep deferred. Task 9 reports any overrun for the owner. |

## Security & Privacy

- [ ] **New API Route** — not applicable: no HTTP routes.
- [ ] **New DB Table/Column** — not applicable: no database. `findingResults` is a field on a `status.jsonl` row (see `Data Schema Integration`).
- [ ] **Role-Gated Mutation** — not applicable.
- [x] **User Input** — the agent-written results file is untrusted-shaped input (`docs/security.md` § Untrusted Content & Prompt Injection, § Input validation). `parseFindingResults` accepts only the exact entry grammar, refuses every other line, and treats ids as data matched against the snapshot. Line numbers are parsed as integers. `why` is secret-scrubbed with `scrubSecrets` and capped at 500 characters before it reaches the committed `status.jsonl`, as `bkit review check` does for `finding-check` `why`. The `--finding-results` and `--prior` paths must resolve inside the checkout through `artifactProblem` in `steps.ts` (the `--artifact` rule), and the `--results` path through `normalizeEvidenceFile` in `review-findings.ts` (the `--evidence-file` rule of `bkit review check`). Tests: Task 3 (`--results` containment), Task 4 (`--finding-results` / `--prior` containment) and Task 5 (scrub and cap).
- [ ] **PII** — not applicable: no personal data. Skip reasons are scrubbed as above.
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [ ] **New Secret/Env Var** — not applicable.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** no new packages. `package.json` and `pnpm-lock.yaml` are unchanged.
- [x] **Dependency Versions:** `pnpm bkit:deps:outdated` exits 1 with outdated packages, none blocking: `@vitest/coverage-v8` 5.1.0→5.1.2, `oxlint-tsgolint` 7.0.2006→7.0.2009, `vitest` 5.1.0→5.1.2, `lint-staged` 17.6.0→17.7.0, `oxlint` 1.92.0→1.97.0, `prettier` 3.9.10→3.10.2, `@types/node` 24.19.2→26.6.11, `cross-spawn` 7.1.2→8.0.0, `vite` 6.4.5→8.4.2. Toolchain: Node v24.22.0 (`.nvmrc` 24), pnpm 10.34.9, git 2.56.0, gh 2.102.0.
- [x] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [x] **User Context:** the build runs in the worktree `.worktrees/1156-update-step-engine`, which `/bkit-build` creates. No user details are missing. The owner choices are Q1-Q3.
- [x] **Project Context:** `docs/decisions.jsonl` rows `958-engine-facts-go-to-status-jsonl-md-is-prose-only`, `958-report-header-declares-its-count-rule` and the `1238-*` rows were read. `docs/knowledge.jsonl` holds no row on update verdicts (searched for `apply-review`, `plan-update`, `design-update`, `verdict header`, `U0`, with a known hit `steps finish` confirming the search works). Knowledge rows carried into tasks: `workflow-ledgers-importing-tests-closes-a-steps-cycle` (Task 5), `instructions-store-clause-text-and-local-entries-need-hand-edits` and `renumbering-a-workflow-leaves-instructions-md-local-entries-stale` (Tasks 7 and 8), `escaped-backticks-inside-a-code-span-are-retokenised-by-prettier` and `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps` (Tasks 7 and 8), `dogfood-template-mirrors-need-install-after-a-core-template-or-core-bkit-doc-edit` (Task 9).
- [x] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` were assessed through `.agents/docs.md` (see `Documentation Consultation`). The test strategy follows `docs/testing.md` § Which tier does a behaviour need?
- [ ] **Prerequisite Plans:** #1238 — Plan and design reviews on shared findings engine (`docs/plans/202612/1238-plan-design-reviews-plan.md`) is merged into `dev` (`d32046c35`), and the issue is closed. The build ticks this box once it has checked its base branch: `steps finish --step=plan-review` writes `reviewFindings` and `round`, and `bkit-plan.md` Step 6 and `bkit-design.md` Step 8 hold the `review open --artifact` call.

### Conditional

- [ ] **Secrets & Env Vars:** not applicable: no new credentials.
- [x] **Schema State:** `status.jsonl` `step-done` rows were checked against `docs/data-schema.md` § Checkout records and `.bkit/core/.bkit/jsonl.md` § `finding-check` rows and review finding snapshots.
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
| architecture | `docs/architecture.md` | yes — new engine logic and flags | `docs/architecture.md` § File placement, § Package boundaries | covered | None. New logic extends files in `.bkit/core/engine/commands/workflow/`, and no new file is added. `steps.ts` already imports `scrubSecrets` from `.bkit/core/engine/commands/workflow/scrub-secrets.ts`, so it gains no `steps → workflows → steps` import cycle (knowledge row `workflow-ledgers-importing-tests-closes-a-steps-cycle`; Task 5). |
| technology | `docs/technology.md` | yes — TypeScript engine, Vitest, git CLI | `docs/technology.md` § Stack | covered | None. `git diff --no-index --no-ext-diff --no-color -U0` runs through `runGit` in `.bkit/core/engine/commands/lib.ts`. |
| security | `docs/security.md` | yes — an agent-written file is parsed, and text reaches a committed row | `docs/security.md` § Untrusted Content & Prompt Injection, § Input validation, § Word ceiling update | covered | None. Strict grammar (Task 2), path containment (Tasks 3 and 4), `scrubSecrets` and the 500-character cap (Task 5), each with a test. The ceiling raise stays with the owner (Task 9). |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Tiers this project has, § Which tier does a behaviour need?, § Test first, § Key test files, § Authoring rule test coverage | covered | `§ Key test files` gains rows for the new coverage (Task 9). |
| data schema | `docs/data-schema.md` | yes — a new `status.jsonl` row field | `docs/data-schema.md` § Checkout records; `.bkit/core/.bkit/jsonl.md` § `finding-check` rows and review finding snapshots | covered | Add `findingResults`, with its `rejected` entry field, to both (Task 5). |
| observability | `docs/observability.md` | yes — new `[bkit-steps]` lines | `docs/observability.md` § Log Format, § `[bkit-steps]` prefix, § `[bkit-review]` prefix | covered | Add the two new `[bkit-steps]` patterns (Task 5). |
| deployments | `docs/deployments.md` | yes — consumer rollback across versions | `docs/deployments.md` § Consumer rollback path | partial | Item 5 names `finding-check`, `challengeFindings` and `reviewFindings` only. Add `findingResults` (Task 5). |
| capabilities | `docs/capabilities.md` | yes — reuse search | `docs/capabilities.md` (review-findings node) | covered | Regenerate the graph after the change (Task 9). |
| design | `docs/design.md` | no — no UI | none | none | None. |
| noise / setup | `docs/noise.md`, `docs/setup.md` | no — no local-setup or noise change | none | none | None. |
| authoring (bkit-repo doc) | `.bkit/core/.bkit/authoring.md` | yes — prompts, workflows and docs are edited | § Which Sections Apply, § All Agent-Read Files, § Prompts and Workflows, § Prompts Only, § Workflows Only, § Docs, § Before You Save | covered | Carried into Tasks 3, 4, 5, 7, 8 and 9 as `READ` lines. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

No database. The only data store touched is the run's `status.jsonl` (`docs/data-schema.md` § Checkout records).

### Data Schema Usage

- **Input (Read):** `plan-review` and `design-review` `step-done` rows: `round`, `attempt`, `reviewFindings[].id`, `reviewFindings[].severity`, `reviewFindings[].title` (added by #1238). `finding-check` rows: `id`, `result`, evidence, read through `activeCheckRows`, `checkStaleEvidence` and `deriveFindingStatuses`. Earlier-round `plan-apply-review` `step-done` rows of the active run choose the diff base. The `workflow-started` row bounds the active run (`activeRunRows`).
- **Output (Write):** the `plan-apply-review` and `design-apply-review` `step-done` rows gain `findingResults`.

### Data Schema Changes

- **ADD:** `findingResults` on `plan-apply-review` and `design-apply-review` `step-done` rows (type: `[{id: string, result: "applied"|"skipped", lines?: number[], why?: string, rejected?: true}] | null`; `null` when the matching review row had no snapshot). `why` is secret-scrubbed and capped at 500 characters. `rejected: true` marks a skipped entry that a `finding-check` row rejected, with evidence not stale, at finish time, so the summary reads the same fact the verdict used. Older engines ignore the field on read.
- **MODIFY:** `Step` in `.bkit/core/engine/ledgers/status.ts` gains `findingResults?: unknown`, beside `challengeFindings?: unknown`.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Changed lines of the updated document | `.bkit/core/engine/commands/workflow/test-blocks.ts` | `git grep -n "diffLines"`; `rg -n "@@ -\\(" .bkit/core/engine`; `docs/capabilities.md` | `diffLines` in `test-blocks.ts` — parses `-U0` hunks into removed and added lines, but gives no new-side line for a pure removal. `addedLines` in `tools/grammar-density.ts` — added lines only. The `HUNK` regex in `branches.ts` — branch-specific. | EXTEND | Add `anchors` (the new-side lines beside a pure removal) to the `diffLines` result. Its only caller is its own test. |
| Running the diff between two files | `.bkit/core/engine/commands/workflow/steps.ts` | `rg -n "export function runGit\|export function git" .bkit/core/engine/commands/lib.ts`; `git diff --no-index` exit-code docs; `rg -n "no-ext-diff" .bkit/core/engine/commands/workflow/worktrees.ts` | `runGit` in `lib.ts` — returns `{ok, stdout, stderr}`, where `ok` is false on exit 1 (differences found). `worktrees.ts` already passes `--no-ext-diff --no-color` | EXTEND | Call `runGit` from `finish` in `steps.ts` (Task 4) with `git diff --no-index --no-ext-diff --no-color -U0 -- <prior> <doc>`, so a consumer's `diff.external` or `color.diff` setting cannot change the hunk headers, and accept output when `stdout` holds hunks or is empty. Use `git show HEAD:<doc>` for the `HEAD` copy. `runGit` itself is used as is. |
| Path containment for `--finding-results`, `--prior` and `--results` | `.bkit/core/engine/commands/workflow/steps.ts`, `.bkit/core/engine/commands/workflow/review.ts` | `rg -n "outside\|isAbsolute" steps.ts review.ts review-findings.ts`; `git grep -n "export function normalizeEvidenceFile"` | `artifactProblem` in `steps.ts` (inside the checkout, exists, non-empty; used for `--artifact`). `normalizeEvidenceFile` in `review-findings.ts` (returns `""` for a path outside the checkout; used for `--evidence-file`) | EXTEND | `finish` checks `--finding-results` and `--prior` with `artifactProblem` (Task 4). `review open` checks `--results`, a file not yet written, with `normalizeEvidenceFile` (Task 3). No third copy of the containment code. |
| Secret scrubbing of each stored skip reason | `.bkit/core/engine/commands/workflow/steps.ts` | `git grep -n "scrubSecrets"`; `grep -n "from \"./steps.js\"" workflows.ts`; knowledge row `workflow-ledgers-importing-tests-closes-a-steps-cycle` | `scrubSecrets` in `.bkit/core/engine/commands/workflow/scrub-secrets.ts`, which `steps.ts`, `review.ts` and `workflows.ts` already import. `workflows.ts` imports `steps.js` and reads `EXIT_NO_RECORD` while it loads, so importing `workflows.ts` from `steps.ts` closes a cycle | EXTEND | Call the already imported `scrubSecrets` from `finish` for each stored `why` (Task 5). `scrub-secrets.ts` itself is used as is. |
| Parse and check results; derive the verdict | `.bkit/core/engine/commands/workflow/review-findings.ts` | `rg -n "export function" review-findings.ts`; `rg -ln "applied\|skipped" .bkit/core/engine/commands/workflow`; `docs/capabilities.md` review-findings node | `review-findings.ts` — the shared findings engine: `snapshotFindings`, `activeCheckRows`, `deriveFindingStatuses`, `reviewVerdict` | EXTEND | Add `parseFindingResults`, `findingResultsProblems` and `updateVerdict` beside `reviewVerdict`, reading severities from `snapshotFindings` and rejected status from `deriveFindingStatuses` with `checkStaleEvidence`'s `staleIds`, as `review open` does. |
| Seed the results file with every id | `.bkit/core/engine/commands/workflow/review.ts` | `rg -n "renderOpenArtifact\|reviewCommand\|latestStepSnapshot\|foldedStepSnapshot" review.ts`; `rg -n "STUB_HEADER\|function stub" steps.ts` | `reviewCommand` `open` verb with `--artifact` (writes the open-findings artifact from the snapshot); `latestStepSnapshot` (the single matching review row); `steps stub` (copies a document under a `PENDING` header, with no ids) | EXTEND | Add `--results=<file>` to `review open` and `renderResultsStub`, reading the snapshot through `latestStepSnapshot`, the same single-row snapshot `finish` checks against. |
| Check results and refuse at finish (Task 4); write the verdict header and the row field (Task 5) | `.bkit/core/engine/commands/workflow/steps.ts` | `rg -n "build-challenge" steps.ts`; `rg -n "function finish\|function readHeader\|STUB_HEADER\|function artifactProblem" steps.ts` | `finish` — already holds a per-step branch for `build-challenge` snapshots, the `reask` / `EXIT_INVALID` refusal path, `artifactProblem` and `readHeader` | EXTEND | Add the `plan/plan-apply-review` and `design/design-apply-review` branch before the agent header loop. Add `--finding-results` and `--prior` to `stepsCommand`. |
| Row field type | `.bkit/core/engine/ledgers/status.ts` | `rg -n "challengeFindings" .bkit/core/engine/ledgers/status.ts` | `Step` — `challengeFindings?: unknown` | EXTEND | Add `findingResults?: unknown`. |
| Summary of skipped findings | `.bkit/core/engine/commands/workflow/summary.ts` | `rg -n "Rejected Findings\|RejectedSummaryItem\|## " summary.ts summary-findings.ts` | `buildSummary` renders `### Rejected Findings` for build challenge. `RejectedSummaryItem` in `summary-findings.ts` | EXTEND | Add a `## Skipped Findings` section for the plan and design workflows, built from the active run's apply-review rows and their stored `rejected` marks. |
| Update prompt contract | `.bkit/core/prompts/bkit-plan-update.md`, `.bkit/core/prompts/bkit-design-update.md`, `.bkit/instructions.md` | `pnpm instructions:show --file bkit-plan-update.md`; `rg -n "update-verdict" .bkit/instructions.md` | The `set-verdict` and `update-verdict-*` clauses (shared by both prompts) | EXTEND | Add one shared clause for filling the results file. Key each prompt's own verdict step on whether the Context names a results file, and leave the text of `set-verdict` (17 carriers) and `update-verdict-*` untouched. |
| Workflow wiring | `.bkit/core/workflows/bkit-plan.md`, `.bkit/core/workflows/bkit-design.md` | `rg -n "plan-apply-review\|design-apply-review" .bkit/core/workflows` | Step 6 and Step 8 `steps finish` calls; #1238's two `review open` calls per step (the first one, and the refresh after a check ran) | EXTEND | Add `--results` to the first `review open` call, and `--finding-results` / `--prior` to `steps finish`. |

No row is `NEW`, so no `[NEW]` file is added.

## Architecture & Component Changes

**Ledger rows:** `1156-update-results-log-artifact-engine-sets-verdict`, `1156-applied-lines-checked-by-diff-against-prior-copy`, `1156-skipped-critical-finding-fails-apply-review`, `1156-oos-build-fix-loop-update-check`, `1156-oos-owner-answer-rounds-engine-verdict`, `1156-oos-fold-addedlines-into-difflines`, `1156-oos-fetch-context-deferrals-fold-incomplete`

### Database Migrations

None. `status.jsonl` gains an optional row field, and no migration is needed (`.agents/rules.md` § bkit migrations: older readers ignore unknown fields).

### Engine (`.bkit/core/engine/`)

#### [MODIFY] `.bkit/core/engine/commands/workflow/test-blocks.ts`

- **Existence Check:** the file exists, and `diffLines` is at line 195.
- `diffLines(diff)` returns `{ removed, added, anchors }`. For each hunk `@@ -a,b +c,0 @@` (a pure removal), `anchors` gains `c` and `c + 1`, dropping `0`. Other hunks add no anchors.

#### [MODIFY] `.bkit/core/engine/commands/workflow/review-findings.ts`

- **Existence Check:** the file exists. `snapshotFindings`, `activeRunRows`, `activeCheckRows`, `checkStaleEvidence`, `deriveFindingStatuses` and `reviewVerdict` sit in it (lines 867, 925, 957, 994, 1162 and 1411).
- `parseFindingResults(text)` reads one entry per top-level list item: ``- `{id}` pending``, ``- `{id}` applied: {n|n-m}[, …]`` or ``- `{id}` skipped: {why}``. Headings and blank lines are allowed. Any other line yields a `{line, problem}` ("is not a finding result").
- `findingResultsProblems({ results, ids, changed, headerLines })` returns every problem in line order: `omits finding {id}`, `names unknown finding {id}`, `lists finding {id} twice`, `{id} is still pending`, `{id} applied names no line`, `{id} applied line {n} is unchanged`, `{id} skipped gives no reason`. `changed` is `added ∪ anchors` from `diffLines`. `headerLines` are line 1 through the first `<!-- verdict:end -->` plus the blank line after it (lines 1-3 under the `steps stub` header), and they never count. A later, stray `<!-- verdict:end -->` in the body does not extend the header.
- `updateVerdict({ results, snapshot, rejected })` returns `{ verdict, skippedCritical, skippedOptional }`. It gives `FAIL` when a `CRITICAL` finding is skipped and not in `rejected`, else `CONCERNS` when any finding is skipped (an `OPTIONAL` one, or one in `rejected`), else `PASS`. `PASS` therefore means every id was applied. A skipped finding in `rejected` counts as handled, so it never gives `FAIL`. `rejected` holds only ids whose derived status is `rejected`; `accepted` and stale-evidence statuses are not in it.

#### [MODIFY] `.bkit/core/engine/commands/workflow/review.ts`

- **Existence Check:** the file exists. `reviewCommand`, `renderOpenArtifact` and `latestStepSnapshot` sit in it (lines 390, 297 and 111).
- `review open --results=<file>` writes `renderResultsStub(snapshot)`: a `# Finding Results` heading, then ``- `{id}` pending`` per snapshot finding in id order. The snapshot comes from `latestStepSnapshot` for the round `--round` selects, the single row `finish` checks against, never from the folded snapshot of every round. The path must pass `normalizeEvidenceFile(raw, ctx.cwd)`; a path outside the checkout is refused and no file is written. Output gains `results` (the written path).

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

- **Existence Check:** the file exists. `finish`, `readHeader`, `artifactProblem`, `EXIT_INVALID` and `stepsCommand` sit in it (lines 1525, 375, 545, 226 and 2569).
- `finish` handles `plan/plan-apply-review` and `design/design-apply-review` before the agent header loop. Steps 1-4 land in Task 4, steps 5-9 in Task 5:
  1. It requires `--finding-results` (exit 2 `needs --finding-results`), and checks `--finding-results` and `--prior` with `artifactProblem` (exit 2 naming the path when one is outside the checkout).
  2. It loads the active run's matching review row: `plan-review` with the same round, `round ?? attempt ?? 1`, or `design-review` round 1.
  3. When `reviewFindings` is an array, it builds `changed` from `diffLines` over `git diff --no-index --no-ext-diff --no-color -U0` between the prior copy and the document. It chooses the prior copy from this run's own rows, never from whatever `HEAD` happens to track:
     - Plan round 1 and design: `--prior`.
     - Plan round 2 and later: the document's `HEAD` copy, and only when this run's rows (`activeRunRows`) hold a `plan-apply-review` `step-done` row for an earlier round, whose finish committed that copy.
     - Neither applies: exit 2 naming the missing prior copy (`needs --prior` in plan round 1 and design, `no earlier-round plan-apply-review row` in a later plan round).
  4. It runs `findingResultsProblems`. Any problem → `ctx.emit({ reask: { agent, artifact: <results file> }, problem })` and `EXIT_INVALID`, with no row and no commit.
  5. It derives the verdict with `updateVerdict`, using the ids that `deriveFindingStatuses` marks `rejected` when given `checkStaleEvidence`'s `staleIds`, as `review open` does, so a rejection whose evidence went stale does not count.
  6. It rewrites the document's first `Verdict:` line, the one above the first `<!-- verdict:end -->`, with the derived verdict.
  7. It sets `extras.findingResults` (each `why` scrubbed with `scrubSecrets` from `scrub-secrets.ts` and capped at 500 characters, and `rejected: true` on each skipped entry in `rejected`) and emits `findingResults`.
  8. On `FAIL`, it logs `[bkit-steps] apply-review FAIL: skipped CRITICAL finding(s) {ids} not rejected by a check`.
  9. With no snapshot, it sets `extras.findingResults = null`, forces `CONCERNS` into the header and logs `[bkit-steps] warning: {step}: no findings snapshot on the review row; finding results unchecked`.
- The results file is added to the step's commit paths (Task 5).
- `stepsCommand.verbs.finish` declares `--finding-results` and `--prior` (Task 4) and the `findingResults` output (Task 5).
- `steps.ts` already imports `scrubSecrets` from `./scrub-secrets.js` (line 76). It never imports `./workflows.js`: `workflows.ts` imports `steps.js` and reads `EXIT_NO_RECORD` while it loads, so that edge would close a `steps → workflows → steps` cycle that throws `ReferenceError: Cannot access ... before initialization` on every `bkit` call (knowledge row `workflow-ledgers-importing-tests-closes-a-steps-cycle`).

#### [MODIFY] `.bkit/core/engine/ledgers/status.ts`

- **Existence Check:** `Step` declares `challengeFindings?: unknown` at line 298.
- `Step` gains `findingResults?: unknown`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/summary.ts`

- **Existence Check:** `buildSummary` is at line 545.
- For the `plan` and `design` workflows, `buildSummary` collects `findingResults` entries with `result: "skipped"` from the active run's apply-review rows (latest row per round). It joins each with the review snapshot's `severity` and `title`, reads the `rejected` mark stored on the entry, and renders `## Skipped Findings` (`- \`{id}\` {severity} — {title}: {why}`, with `(rejected by check)` when rejected). With none, the section is omitted.

### Prompts and Workflows (`.bkit/core/`)

#### [MODIFY] `.bkit/core/prompts/bkit-plan-update.md` and `.bkit/core/prompts/bkit-design-update.md`

- **Existence Check:** both files exist. The last process step of each sets the verdict (step 19 at `bkit-plan-update.md:121` and step 13 at `bkit-design-update.md:93`), and the `Verdict:` output line sits under `**Output format:**` (lines 129 and 101).
- In `bkit-plan-update.md` only, the step 1 seed command (line 82) gains `--strip-header`, as `bkit-design-organise.md:51` already passes it. `stripHeader` in `steps.ts` drops everything down to the first `<!-- verdict:end -->` line and leaves a file without one unchanged, so the engine needs no change. The seed sentence above the command stays as it is.
- A new shared clause in `.bkit/instructions.md` § Clauses covers filling the results file: when the Context names a results file, replace each `pending` entry with `applied: {line numbers of the updated document it changed}` or `skipped: {reason}`, and leave `Verdict: PENDING`. The entry grammar is written as a double-backtick span (knowledge row `escaped-backticks-inside-a-code-span-are-retokenised-by-prettier`).
- The verdict step is keyed on the engine path: when the Context names a results file, leave `Verdict: PENDING`; otherwise set the verdict as today. Owner-answer rounds and the plan close path's corrective pass name no results file, so they still get a verdict. The condition goes in each prompt's own step wording; the text of the `set-verdict` clause (17 carriers) and the `update-verdict-*` clauses stays unchanged.
- The `Verdict:` output line keeps its tokens, and its bracket says the engine sets it when a results file is named. The bracket uses no uppercase word of 3+ letters, because `verdict-vocabulary.test.ts` reads those as verdict values.

#### [MODIFY] `.bkit/core/workflows/bkit-plan.md`

- **Existence Check:** the `Step 6 — Apply Review` heading exists (line 415).
- The first `review open` call, which opens sub-step 3, gains `--results="docs/plans/{YYYYMM}/logs/{FID}/plan-update-results.md"`. The second one, which refreshes `plan-review-open.md` after a check ran, stays as it is: a check adds no finding id.
- All three Step 6 `@bkit-plan-update` invocations add `Update: docs/plans/{YYYYMM}/logs/{FID}/plan-update-results.md`: the round-1 call, the later-round call and the corrective `plan-check` call in sub-step 5.
- The corrective `plan-check` Context adds "keep the line numbers in `plan-update-results.md` current".
- The `## Local Instructions` entry for that corrective line in `.bkit/instructions.md` (under `- source: .bkit/core/workflows/bkit-plan.md`) is updated to the new text.
- `steps finish` adds `--finding-results=docs/plans/{YYYYMM}/logs/{FID}/plan-update-results.md --prior=docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md`. The engine uses `--prior` in round 1 only.
- The close path's corrective `@bkit-plan-update` invocation stays as it is, with no results file, so the agent sets the verdict there.

#### [MODIFY] `.bkit/core/workflows/bkit-design.md`

- **Existence Check:** the `Step 8 — Apply Review` heading exists (line 480).
- The first `review open` call, which opens sub-step 1, gains `--results="docs/plans/{YYYYMM}/logs/{FID}/design-update-results.md"`. The refresh call after a check stays as it is.
- `@bkit-design-update` adds `Update: docs/plans/{YYYYMM}/logs/{FID}/design-update-results.md`.
- `steps finish` adds `--finding-results=docs/plans/{YYYYMM}/logs/{FID}/design-update-results.md --prior=docs/plans/{YYYYMM}/logs/{FID}/design-v1-draft.md`.
- Any `## Local Instructions` entry in `.bkit/instructions.md` under `- source: .bkit/core/workflows/bkit-design.md` that quotes an edited Step 8 line is updated to the new text.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| Agent-set `Verdict` in review rounds: the verdict step of `.bkit/core/prompts/bkit-plan-update.md` and of `.bkit/core/prompts/bkit-design-update.md` (steps 19 and 13) | `updateVerdict` in `review-findings.ts`, written into the header by `finish` in `steps.ts` | UPDATE | An in-file change, not a removal: when the Context names a results file the agent no longer sets the verdict, and otherwise (owner-answer rounds and the plan close path's corrective pass) it still does. Each prompt's own step wording is rewritten in Task 7; no `[DELETE]` entry or removal task applies. |

No test file or test case becomes obsolete. The existing `diffLines > reads removed and added lines from -U0 hunk headers` test is updated in place to expect `anchors` (Task 1). Existing `workflow-shape.test.ts` assertions on the update prompts (the test `carries draft formatting findings through review and update, with a strict final check`, line 2444, and the #1238 test at line 5159) keep their strings and are re-run in Tasks 7 and 8.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/knowledge.jsonl` | None. |
| `docs/decisions.jsonl` | Done at plan time: `1156-update-results-log-artifact-engine-sets-verdict`, `1156-applied-lines-checked-by-diff-against-prior-copy`, `1156-skipped-critical-finding-fails-apply-review`. |
| `docs/architecture.md` | None: no new component or file kind. |
| `docs/technology.md` | None. |
| `docs/data-schema.md` | § Checkout records: `findingResults` on `plan-apply-review` / `design-apply-review` `step-done` rows, with the `rejected` entry field (Task 5). |
| `.bkit/core/.bkit/jsonl.md` | § `finding-check` rows and review finding snapshots: a `findingResults` record row (Task 5). |
| `docs/design.md` | None: no UI. |
| `docs/testing.md` | § Key test files: extend the `review-findings.test.ts` and `steps.test.ts` rows, and add `review.test.ts`, `review.integration.test.ts` and `summary.test.ts` coverage notes (Task 9). |
| `docs/observability.md` | § `[bkit-steps]` prefix: the `apply-review FAIL` and `no findings snapshot` patterns (Task 5). |
| `docs/deployments.md` | § Consumer rollback path item 5: older versions ignore `findingResults` (Task 5). |
| `.bkit/core/.bkit/cli.md` | Regenerated by `pnpm cli:sync` for `review open --results` (Task 3), `steps finish --finding-results` / `--prior` (Task 4) and the `findingResults` output (Task 5). |
| `.bkit/core/.bkit/prompts.md` | Catalog rows for `bkit-plan-update` and `bkit-design-update` (Task 7). |
| `.bkit/core/.bkit/workflows.md` | `/bkit-design` Step 8 and `/bkit-plan` Step 6 rows, and the verdict table rows for the apply-review steps (Task 8). |
| `.bkit/instructions.md` | The new shared clause and the prompts' `## Local Instructions` entries (Task 7), and the `bkit-plan.md` / `bkit-design.md` `## Local Instructions` entries for the edited Step 6 and Step 8 lines (Task 8), each synced by `pnpm instructions:sync`. |
| `docs/capabilities.md` | Graph regenerated (Task 9). |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None: no database. | `status.jsonl` rows that carry `findingResults` stay valid for older engines, which ignore the field. |
| **Code** | `git revert {COMMIT}` of the #1156 change, engine and workflows together | Reverting only the engine would leave workflows passing `--finding-results` to an engine that rejects the unknown flag. Revert both, or pin the previous `@cbartens/bkit` version (`docs/deployments.md` § Consumer rollback path). |
| **Risk window** | None: engine, prompts and workflows ship in one package version. | — |

Code-only — `git revert` sufficient.

## Agent Execution Runbook

Integration shape: both groups land in one PR. Group 1 makes `--finding-results` required on `steps finish` for the apply-review steps, while the shipped `bkit-plan.md` Step 6 and `bkit-design.md` Step 8 pass it only after Task 8, and `dist/` is rebuilt only in Task 9. A PR holding Group 1 alone would make every apply-review step exit 2. Each group passes its own tests.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Engine — changed lines, finding results and refusals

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
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `update finding results > refuses an applied line the diff did not change or that sits in the verdict header up to the first marker` fails on an unchanged line, a header line or the blank line 3 passing without "P1-1 applied line 40 is unchanged", or on a changed body line below a stray second `<!-- verdict:end -->` being refused
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `update finding results > refuses a skipped entry with no reason` fails on an empty reason passing without "P1-2 skipped gives no reason"
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `update finding results > derives FAIL from a skipped CRITICAL no check rejected and CONCERNS once a check rejected it` fails on `updateVerdict` giving `PASS` with `P1-2` in "skippedCritical", giving anything but `FAIL` when `P1-2`'s status is `accepted`, or giving `FAIL` or `PASS` after `P1-2` is rejected
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `update finding results > derives CONCERNS from a skipped OPTIONAL and PASS only when every finding is applied` fails on `updateVerdict` giving `PASS` with a skipped `OPTIONAL`, rejected or not, or `CONCERNS` with none skipped

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Seed the results file from the findings snapshot with `bkit review open --results`
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Docs (CLI spec text synced into `.bkit/core/.bkit/cli.md`)
  - **READ:** `docs/security.md`: § Input validation (path containment, as for `--evidence-file`)
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?, § Test first
  - **READ:** `renderOpenArtifact` in `.bkit/core/engine/commands/workflow/review.ts`: how the open artifact is rendered from the snapshot
  - **READ:** `latestStepSnapshot` in `.bkit/core/engine/commands/workflow/review.ts`: the single matching review row, the same snapshot `steps finish` checks against in Task 4
  - **READ:** `normalizeEvidenceFile` in `.bkit/core/engine/commands/workflow/review-findings.ts`: returns `""` for a path outside the checkout
  - **UPDATE:** `reviewCommand` in `.bkit/core/engine/commands/workflow/review.ts`: add `--results=<file>` to the `open` verb. Refuse a path that `normalizeEvidenceFile(raw, ctx.cwd)` returns as `""`, then write `renderResultsStub(snapshot)` from the `latestStepSnapshot` of the selected round, never the folded snapshot of every round, and add `results` to the verb's `output`.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate with `pnpm cli:sync` (never hand-edit inside `<!-- cli:start -->` … `<!-- cli:end -->`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.test.ts`: add the two tests below
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `bkit review open --results` writes one `pending` entry per snapshot id of the requested round and refuses a path outside the checkout, `pnpm cli:sync` leaves `.bkit/core/.bkit/cli.md` unchanged, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/tools/cli-doc.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open --results seeds one pending entry per snapshot finding id` fails on the written file missing the "- `P1-2` pending" entry for a snapshot that holds `P1-2`, or on a round-2 stub also listing round-1 ids
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open --results refuses a path outside the checkout` fails on `review open` writing `../outside-results.md` instead of refusing it

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Choose the prior copy and refuse incomplete or unprovable finding results in `bkit steps finish` for `plan-apply-review` and `design-apply-review`
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Docs (CLI spec text)
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection, § Input validation
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?, § Test first
  - **READ:** `runGit` in `.bkit/core/engine/commands/lib.ts`: `ok` is false when `git diff --no-index` exits 1 on differences
  - **READ:** `artifactProblem` in `.bkit/core/engine/commands/workflow/steps.ts`: the containment check `--artifact` uses, reused for `--finding-results` and `--prior`
  - **READ:** `activeRunRows` in `.bkit/core/engine/commands/workflow/review-findings.ts`: this run's rows, which hold any earlier-round `plan-apply-review` row
  - **UPDATE:** `finish` in `.bkit/core/engine/commands/workflow/steps.ts`: add steps 1-4 of the apply-review branch in `Architecture & Component Changes` before the agent header loop: require `--finding-results`, check both paths with `artifactProblem`, choose the prior copy from this run's own rows (plan round 1 and design: `--prior`, exit 2 `needs --prior` without it; later plan rounds: the `HEAD` copy only when an earlier-round `plan-apply-review` row exists in this run, else exit 2 `no earlier-round plan-apply-review row`), diff with `git diff --no-index --no-ext-diff --no-color -U0`, and refuse every `findingResultsProblems` problem with a `reask` and `EXIT_INVALID`
  - **UPDATE:** `stepsCommand` in `.bkit/core/engine/commands/workflow/steps.ts`: declare `--finding-results` and `--prior` on `finish`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate with `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: add a `describe("steps finish update finding results")` block with the tests below, built like `describe("steps finish build-challenge shared findings")`, in a real temporary git checkout
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** `bkit steps finish` refuses bad results with exit 6 and a `reask`, exits 2 on a missing `--finding-results`, a path outside the checkout or a missing prior copy, diffs plan round 1 and design against `--prior` even when `HEAD` tracks an earlier run's copy, `pnpm cli:sync` leaves `.bkit/core/.bkit/cli.md` unchanged, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/tools/cli-doc.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish update finding results > refuses plan-apply-review results that omit an id and re-asks bkit-plan-update` fails on `finish` writing a row instead of exiting 6 with a `reask` whose problem says "omits finding P1-2"
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish update finding results > refuses an apply-review step without --finding-results` fails on `finish` writing a row instead of exiting 2 with "needs --finding-results"
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish update finding results > refuses --finding-results or --prior outside the checkout` fails on `finish` reading `../results.md` or `../draft.md` instead of exiting 2 with "is outside"
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish update finding results > design-apply-review checks applied lines against the --prior draft` fails on an applied line equal in `design-v1-draft.md` and `design-v2-reviewed.md` passing without "D1-1 applied line 12 is unchanged"
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish update finding results > plan round 2 checks applied lines against the HEAD copy committed by this run's round-1 apply-review` fails on round 2 diffing against `--prior` and refusing a line changed since the round-1 commit, or on a line unchanged since that commit passing without "P2-1 applied line 30 is unchanged"
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish update finding results > a plan rerun's round 1 diffs against --prior although HEAD tracks an earlier run's plan-v2-reviewed.md` fails on round 1 diffing against the earlier run's `HEAD` copy, so a line equal in `plan-v1-draft.md` passes without "P1-1 applied line 20 is unchanged"
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish update finding results > a design rerun diffs against --prior although HEAD tracks an earlier run's design-v2-reviewed.md` fails on the earlier run's `HEAD` copy being used, so a line equal in `design-v1-draft.md` passes without "D1-1 applied line 20 is unchanged"
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish update finding results > exits 2 naming the missing prior copy when none applies` fails on `finish` writing a row or diffing against `HEAD` instead of exiting 2 with "needs --prior" in plan round 1, or with "no earlier-round plan-apply-review row" in a round 2 that has none

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Engine verdict and summary, prompts, workflows, docs and rebuild

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Write the engine verdict and `findingResults` in `bkit steps finish`
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Docs (CLI spec text and doc rows)
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection, § Input validation
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?, § Test first
  - **READ:** `readHeader` in `.bkit/core/engine/commands/workflow/steps.ts`: the header the agent loop reads after the engine writes the verdict
  - **READ:** `checkStaleEvidence` in `.bkit/core/engine/commands/workflow/review-findings.ts`: the `staleIds` that `review open` passes to `deriveFindingStatuses`
  - **READ:** `docs/knowledge.jsonl`: row `workflow-ledgers-importing-tests-closes-a-steps-cycle` (a new `steps.ts` import edge can crash every `bkit` call at load; only the built CLI shows it)
  - **READ:** `scrubSecrets` in `.bkit/core/engine/commands/workflow/scrub-secrets.ts`: `steps.ts` already imports it; it is used as is
  - **UPDATE:** `finish` in `.bkit/core/engine/commands/workflow/steps.ts`: add steps 5-9 of the apply-review branch in `Architecture & Component Changes` (verdict from `updateVerdict` with stale-aware `rejected` ids, first `Verdict:` line rewritten, `findingResults` with scrubbed and capped `why` and `rejected: true` marks, the two `[bkit-steps]` lines), and add the results file to the commit paths. Scrub with the `scrubSecrets` that `steps.ts` already imports from `./scrub-secrets.js`, never through `./workflows.js`.
  - **UPDATE:** `stepsCommand` in `.bkit/core/engine/commands/workflow/steps.ts`: declare the `findingResults` output on `finish`
  - **UPDATE:** `Step` in `.bkit/core/engine/ledgers/status.ts`: add `findingResults?: unknown`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate with `pnpm cli:sync`
  - **UPDATE:** `docs/data-schema.md`: § Checkout records — `findingResults` on `plan-apply-review` and `design-apply-review` `step-done` rows, with the `rejected` entry field
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: § `finding-check` rows and review finding snapshots — add a `findingResults` row to the table (fields, `null` meaning, `rejected` mark, scrubbing and cap)
  - **UPDATE:** `docs/observability.md`: § `[bkit-steps]` prefix — the `apply-review FAIL: skipped CRITICAL finding(s)` and `no findings snapshot on the review row` patterns
  - **UPDATE:** `docs/deployments.md`: § Consumer rollback path item 5 — older versions ignore `findingResults`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: add the four tests below to the `describe("steps finish update finding results")` block
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.integration.test.ts`: add the end-to-end CLI test below
  - **DEPENDS ON:** 2, 4
  - **DONE WHEN:**
    - `bkit steps finish` writes the derived verdict into the document header and `findingResults` onto the row, and commits the results file.
    - `steps.ts` does not import `./workflows.js`.
    - `pnpm build && node dist/cli.js help` exits 0 with no `ReferenceError`.
    - `pnpm cli:sync` leaves `.bkit/core/.bkit/cli.md` unchanged.
    - `pnpm bkit:test:file .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/review.integration.test.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/tools/cli-doc.test.ts` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish update finding results > writes the engine verdict over the agent header and records findingResults` fails on the row and header keeping the agent's `PASS` when the `CRITICAL` `P1-2` is skipped, on the row lacking "findingResults", or on the step's commit leaving out `plan-update-results.md`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish update finding results > gives CONCERNS and a warning when the review row has no findings snapshot` fails on `finish` giving the agent's verdict or logging no "no findings snapshot on the review row"
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish update finding results > scrubs and caps the stored skip reason` fails on the row's `why` keeping a `ghp_` token instead of "<redacted>", or running past 500 characters
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish update finding results > counts a check-rejected skip as handled but not a stale-evidence rejection and logs the FAIL ids` fails on `finish` giving `FAIL` for a skipped `CRITICAL` rejected with current evidence, leaving `rejected: true` off its entry, giving `CONCERNS` once that evidence went stale, or logging no "apply-review FAIL: skipped CRITICAL finding(s)"
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `plan apply-review sets the verdict and findingResults from a real review snapshot` fails on the real CLI flow (`steps finish` for `plan-review`, `review open --results`, filled results, `steps finish` for `plan-apply-review`) leaving the header `PENDING` or the row without `findingResults`

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** List skipped findings with their reasons in the plan and design run summary
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?, § Test first
  - **READ:** `RESOLVED_BY` in `.bkit/core/engine/commands/workflow/summary.ts`: an apply-review `PASS` resolves its review row, so the engine verdict is what resolves it; the design-spike rule accepts only a `design-apply-review` `PASS` and stays unchanged
  - **READ:** `RejectedSummaryItem` in `.bkit/core/engine/commands/workflow/summary-findings.ts`: the build-challenge rejected-findings item shape to mirror
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: render `## Skipped Findings` for the plan and design workflows from the active run's apply-review `findingResults`, joined with the review snapshot's severity and title and marked `(rejected by check)` when the entry's stored `rejected` mark is set. Omit the section when nothing was skipped.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: add the tests below
  - **DEPENDS ON:** 5
  - **DONE WHEN:** a plan or design summary with skipped findings shows `## Skipped Findings`, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/summary.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > lists skipped plan findings with their reasons under Skipped Findings` fails on the summary lacking "## Skipped Findings" or the skipped `P1-3` reason
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary > marks a skipped design finding that a check rejected` fails on the `D1-2` line lacking "(rejected by check)", or on a design-spike `FAIL` counted as resolved after an engine `CONCERNS` on `design-apply-review`

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Update both update prompts to fill the results file and leave the verdict to the engine when the Context names a results file, and strip the prior verdict header when the plan prompt seeds a new version
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Prompts Only, § Before You Save
  - **READ:** `docs/testing.md`: § Authoring rule test coverage
  - **READ:** `.bkit/instructions.md`: the shared wording each prompt carries, from `pnpm instructions:show --file bkit-plan-update.md` and `pnpm instructions:show --file bkit-design-update.md`
  - **READ:** `docs/knowledge.jsonl`: rows `instructions-store-clause-text-and-local-entries-need-hand-edits`, `escaped-backticks-inside-a-code-span-are-retokenised-by-prettier` and `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps` (hand-edit the store's local entries, write the entry grammar as a double-backtick span, and keep the edits word-neutral where possible)
  - **UPDATE:** `.bkit/instructions.md`: add one shared clause in § Clauses for filling the results file (replace each `pending` entry with `applied: {lines}` or `skipped: {reason}`, use line numbers of the updated document, and leave `Verdict: PENDING`), and update the prompts' `## Local Instructions` entries for every edited line. Leave the text of the `set-verdict` clause (17 carriers) and the `update-verdict-*` clauses unchanged. Run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, then `pnpm instructions:sync` once the report shows the expected change.
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-update.md`: in process step 1, add `--strip-header` to the end of the `steps stub` command (line 82), as `bkit-design-organise.md:51` passes it. Leave the sentence above it and the seed step of `bkit-design-update.md` unchanged.
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-update.md`: apply the shared clause, key the verdict step (step 19) in the prompt's own wording on the engine path (when the Context names a results file, leave `Verdict: PENDING`; otherwise set the verdict), and change the `Verdict:` output line's bracket to say `bkit steps finish` sets it when a results file is named, with no uppercase word of 3+ letters in the bracket
  - **UPDATE:** `.bkit/core/prompts/bkit-design-update.md`: apply the shared clause, key the verdict step (step 13) the same way, and change the `Verdict:` output line's bracket the same way
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-update.md`: on Q2 answer B only, remove the #1238 in-document note for rejected findings, and name #1238's `workflow-shape.test.ts` test `plan and design update prompts read the open-findings artifact, skip rejected items with reasons without Verdict FAIL, and surface unsettled CRITICAL items` on this task's `TEST FIRST`
  - **UPDATE:** `.bkit/core/prompts/bkit-design-update.md`: on Q2 answer B only, remove the same note
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: update the catalog rows for `bkit-plan-update` and `bkit-design-update`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add the four prompt-contract tests below
  - **DEPENDS ON:** 3, 4, 5
  - **DONE WHEN:** the seed command in `bkit-plan-update.md` passes `--strip-header`, and both prompts pass the authoring and contract checks: `pnpm bkit:test:file .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/tools/instructions-sources.test.ts .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts .bkit/core/engine/audits/repo/agent-wording.test.ts .bkit/core/engine/audits/workflows/question-option-format.test.ts .bkit/core/engine/audits/workflows/catalog-parity.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan and design update prompts fill the finding results file with one applied or skipped entry per id` fails on either prompt lacking the "applied: {lines}" and "skipped: {reason}" entry shape
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan and design update prompts leave Verdict PENDING when the Context names a results file and set it otherwise` fails on either prompt still setting `Verdict` without the "names a results file" condition, or keying the verdict step on "## Owner answers"
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the plan close path's corrective bkit-plan-update pass names no results file so the prompt sets the verdict` fails on the close-path corrective invocation in `bkit-plan.md` naming a results file, or on `bkit-plan-update.md` setting the verdict only for "## Owner answers" inputs, which would leave `{FID}-plan.md` at `Verdict: PENDING`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the plan update prompt strips a prior verdict header when it seeds a new version` fails on the `steps stub` command in `bkit-plan-update.md` lacking "--strip-header"

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Wire the results file into `/bkit-plan` Step 6 and `/bkit-design` Step 8
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Workflows Only, § Before You Save
  - **READ:** `docs/testing.md`: § Authoring rule test coverage
  - **READ:** `.bkit/instructions.md`: the shared wording each workflow carries, from `pnpm instructions:show --file bkit-plan.md` and `pnpm instructions:show --file bkit-design.md`
  - **READ:** `docs/knowledge.jsonl`: rows `instructions-store-clause-text-and-local-entries-need-hand-edits`, `renumbering-a-workflow-leaves-instructions-md-local-entries-stale` and `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps` (an edited workflow line leaves the store's local entry stale until it is hand-edited; keep the edits word-neutral where possible)
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: in Step 6, add `--results="docs/plans/{YYYYMM}/logs/{FID}/plan-update-results.md"` to the first `review open` call (it opens sub-step 3; leave the refresh call after a check as it is), add `Update: docs/plans/{YYYYMM}/logs/{FID}/plan-update-results.md` to all three `@bkit-plan-update` invocations (round 1, later rounds and the corrective `plan-check` pass in sub-step 5), add "keep the line numbers in `plan-update-results.md` current" to the corrective `plan-check` Context, and add `--finding-results=docs/plans/{YYYYMM}/logs/{FID}/plan-update-results.md --prior=docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md` to `steps finish`. Leave the close path's corrective invocation without a results file.
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: in Step 8, add `--results="docs/plans/{YYYYMM}/logs/{FID}/design-update-results.md"` to the first `review open` call (it opens sub-step 1; leave the refresh call after a check as it is), add `Update: docs/plans/{YYYYMM}/logs/{FID}/design-update-results.md` to `@bkit-design-update`, and add `--finding-results=docs/plans/{YYYYMM}/logs/{FID}/design-update-results.md --prior=docs/plans/{YYYYMM}/logs/{FID}/design-v1-draft.md` to `steps finish`
  - **UPDATE:** `.bkit/instructions.md`: update the `## Local Instructions` entries under `- source: .bkit/core/workflows/bkit-plan.md` (including the corrective `plan-check` line) and `- source: .bkit/core/workflows/bkit-design.md` for every edited line. Run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, then `pnpm instructions:sync` once the report shows the expected change.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the `/bkit-design` Step 8 and `/bkit-plan` Step 6 rows, and the verdict table rows for `design-apply-review` and `plan-apply-review` (the engine sets the verdict from finding results)
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: regenerate after reviewing the rendered diff, with `pnpm exec vitest run .bkit/core/engine/render/trackers.test.ts -u`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: regenerate the same way
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add the three workflow tests below
  - **DEPENDS ON:** 3, 4, 5, 7
  - **DONE WHEN:** both workflows pass the authoring and contract checks: `pnpm bkit:test:file .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/render/trackers.test.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/tools/instructions-sources.test.ts .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts .bkit/core/engine/commands/workflow/step-table.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-plan.md Step 6 seeds plan-update-results.md and passes it to the update agent and to steps finish` fails on Step 6 lacking "--finding-results=docs/plans/{YYYYMM}/logs/{FID}/plan-update-results.md" or the `review open --results` seed
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-plan.md Step 6 corrective plan-check pass keeps the finding results line numbers current` fails on the corrective Context lacking "keep the line numbers in `plan-update-results.md` current", or on the corrective invocation lacking `Update: docs/plans/{YYYYMM}/logs/{FID}/plan-update-results.md`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-design.md Step 8 seeds design-update-results.md and passes --finding-results and --prior to steps finish` fails on Step 8 lacking "--prior=docs/plans/{YYYYMM}/logs/{FID}/design-v1-draft.md"

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Update the test docs, rebuild `dist/`, re-render mirrors, refresh the capability graph, check word ceilings and dogfood
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Docs, § Before You Save
  - **READ:** `docs/architecture.md`: § File placement (build output and install mirrors)
  - **READ:** `docs/technology.md`: § Stack (build)
  - **READ:** `docs/security.md`: § Word ceiling update (a raise needs the owner's yes in chat first)
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: current ceilings (never edited by hand)
  - **READ:** `docs/knowledge.jsonl`: row `dogfood-template-mirrors-need-install-after-a-core-template-or-core-bkit-doc-edit` (the install flags a dogfood run needs; a bare or `--all` install errors)
  - **UPDATE:** `docs/testing.md`: § Key test files — extend the `review-findings.test.ts` and `steps.test.ts` rows, and note the `review.test.ts`, `review.integration.test.ts` and `summary.test.ts` coverage
  - **UPDATE:** `docs/capabilities.md`: refresh from the worktree with `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check`
  - **DEPENDS ON:** 5, 6, 7, 8
  - **DONE WHEN:**
    - `pnpm build` succeeds and `dist/` is rebuilt.
    - `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders the mirrors, and `bkit check` and `pnpm bkit:check:dist` pass.
    - `pnpm bkit:graph:check` passes.
    - `pnpm bkit:test:file .bkit/core/engine/tools/cli-doc.test.ts .bkit/core/engine/audits/workflows/catalog-parity.test.ts .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts .bkit/core/engine/commands/workflow/step-table.test.ts` passes.
    - `pnpm bkit:text:ceiling check` passes, or on an overrun the task stops and reports the measured overrun per folder, so the orchestrator can ask the owner for the raise (`docs/security.md` § Word ceiling update).
    - A fresh scratch consumer run (`node dist/cli.js install --claude --codex --cursor --antigravity --opencode=<provider>`, then `node dist/cli.js check`) shows the updated `bkit-plan-update` and `bkit-design-update` agents and `bkit-plan.md` / `bkit-design.md` mirrors on disk.
  - **TEST FIRST:** n/a — docs, generated mirrors, `dist/` rebuild, graph refresh, ceiling check and dogfood; behaviour tests are in Tasks 1-8

<!-- bkit:task 9 end -->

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
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass. This includes the `workflow-shape.test.ts` update-prompt assertions, `instructions*.test.ts`, `verdict-vocabulary.test.ts`, `agent-wording.test.ts`, `question-option-format.test.ts`, `counter-prose-audit.test.ts`, `step-table.test.ts` and the render snapshots.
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
- [ ] **Test Synchronization:** the existing `workflow-shape.test.ts` assertions on `bkit-plan.md` Step 6 and the update prompts (lines 2444 and 5159) still pass, and the `bkit-plan.none.txt` / `bkit-design.none.txt` render snapshots match after review.
- [ ] **Build Configuration:** `tsconfig.json` keeps `*.test.ts` out of `dist/`, and `pnpm bkit:check:dist` passes.
- [ ] **Unit (`.bkit/core/engine/commands/workflow/review-findings.test.ts`, `steps.test.ts`, `review.test.ts`, `summary.test.ts`, `test-blocks.test.ts`):** the Task 1-6 Unit rows of the `Derived Test Matrix`. `steps.test.ts` uses a real temporary git checkout.
- [ ] **Integration (`.bkit/core/engine/commands/workflow/review.integration.test.ts`):** the full CLI flow from a review snapshot to an apply-review row against a temporary consumer filesystem, with no mocks at the git or file boundary.
- [ ] **Static (`.bkit/core/engine/audits/workflows/workflow-shape.test.ts`):** the Task 7-8 prompt and workflow contract rows.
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
