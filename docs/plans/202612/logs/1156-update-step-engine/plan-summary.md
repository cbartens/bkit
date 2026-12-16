Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- plan-apply-review CONCERNS
- 4 deferral(s) from this run remain open

## Decisions Taken Without You

- `1156-update-results-log-artifact-engine-sets-verdict`. Decided by step 5.
- `1156-applied-lines-checked-by-diff-against-prior-copy`. Decided by step 1.
- `1156-skipped-critical-finding-fails-apply-review`. Decided by step 1.
- `1156-scrub-secrets-moves-to-commands-lib`. Decided by step 5.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1156-update-step-engine/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1156-update-step-engine/plan-v1-draft.md`, `docs/plans/202612/logs/1156-update-step-engine/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1156-update-step-engine/related-deferrals.md`, `docs/plans/202612/logs/1156-update-step-engine/related-failures.md`, `docs/plans/202612/logs/1156-update-step-engine/plan-related-issues.md` |
| plan-review | CONCERNS | 11 | 1 | `docs/plans/202612/logs/1156-update-step-engine/plan-review-1.md`, `docs/plans/202612/logs/1156-update-step-engine/plan-review-2.md`, `docs/plans/202612/logs/1156-update-step-engine/plan-scope-check.md` |
| plan-apply-review | CONCERNS | - | 1 | `docs/plans/202612/logs/1156-update-step-engine/plan-v2-reviewed.md`, `docs/plans/202612/logs/1156-update-step-engine/plan-update-check.md` |

## Resolved Findings

None

## Reassessed Findings

- plan-review CONCERNS, remaining findings assessed by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1156-update-step-engine/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1156-update-step-engine/plan-v1-draft.md`, `docs/plans/202612/logs/1156-update-step-engine/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1156-update-step-engine/related-deferrals.md`, `docs/plans/202612/logs/1156-update-step-engine/related-failures.md`, `docs/plans/202612/logs/1156-update-step-engine/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1156-update-step-engine/plan-review-1.md`, `docs/plans/202612/logs/1156-update-step-engine/plan-review-2.md`, `docs/plans/202612/logs/1156-update-step-engine/plan-scope-check.md` |
| plan-apply-review | CONCERNS | 1 | `docs/plans/202612/logs/1156-update-step-engine/plan-v2-reviewed.md`, `docs/plans/202612/logs/1156-update-step-engine/plan-update-check.md` |

## Acceptance Scenario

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
- **IF** a `CRITICAL` finding is skipped and no `finding-check` row rejected it **→ THEN** the verdict is `FAIL` and the workflow takes its Failure Path. **IF** any other finding is skipped (an `OPTIONAL` one, or one a check rejected) **→ THEN** the verdict is `CONCERNS`. **IF** every finding is applied **→ THEN** the verdict is `PASS`.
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
| An applied entry names a line inside the verdict header: lines 1-2 (the `Verdict:` line and the first `<!-- verdict:end -->`) or the blank line 3 after them | Exit 6 with a `reask`. Header lines never count as changed, including an anchor that a top-of-body edit puts on line 3. |
| The document body holds a stray second `Verdict:` line and `<!-- verdict:end -->` (open failure `plan-update-stub-keeps-prior-verdict-header`) | Only the first `<!-- verdict:end -->` ends the header. Changed body lines below the stray marker still count, and `steps finish` rewrites only the first `Verdict:` line. |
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

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption [check this first]:** #1238 lands before this plan's build, as its plan describes. It adds `reviewFindings` snapshots with ids `P{round}-{n}` and `D1-{n}` and a `round` field on `plan-review` and `design-review` `step-done` rows, and adds `bkit review open` runs (writing `plan-review-open.md` and `design-review-open.md`) to `bkit-plan.md` Step 6 and `bkit-design.md` Step 8. → If #1238 changes those names or drops the snapshot, Tasks 3, 4, 5 and 8 have no ids to seed or check, and the build stops at Gate 1 until this plan is updated. The `Prerequisite Plans` box in `Pre-Flight` stays unticked until #1238 is merged into the base branch.
- **Assumption [check this first]:** The update agent can see, through its `Read` tool, the line numbers that `git diff -U0` reports for the updated document. Both count from the top of the file, including the verdict header that `steps stub` adds: the `Verdict:` line (line 1), `<!-- verdict:end -->` (line 2) and a blank line 3. → If an agent counts lines in a different way, a correct `applied` entry is refused as "unchanged". The `reask` absorbs one mistake. Repeated refusals would show up as Failure Path runs.
- **Assumption:** The `plan-check` corrective pass (Step 6 sub-step 4) edits few lines, so the corrective agent, which gets `plan-update-results.md` under `Update`, can keep the results' line numbers current when told to. → If it cannot, `steps finish` refuses with a `reask`, and a second refusal takes the Failure Path.
- **Assumption:** The prompt and workflow wording fits the word ceilings in `scripts/gate/bkit-text-ceiling.json`, or the owner raises them. → If the check fails, Task 9 stops and reports the measured overrun. Only the owner runs `pnpm bkit:text:ceiling update --reason "<why>"` (`docs/security.md` § Word ceiling update).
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

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1156
```

Or, to address the reasons first: `/bkit-plan #1156`
