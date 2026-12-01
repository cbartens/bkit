Verdict: PASS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

PASS

- No unresolved finding, failing check, open task, accepted limitation or open deferral.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202611/logs/1052-gate-evidence-plan/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202611/logs/1052-gate-evidence-plan/plan-v1-draft.md`, `docs/plans/202611/logs/1052-gate-evidence-plan/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202611/logs/1052-gate-evidence-plan/related-deferrals.md`, `docs/plans/202611/logs/1052-gate-evidence-plan/related-failures.md`, `docs/plans/202611/logs/1052-gate-evidence-plan/plan-related-issues.md` |
| plan-review | CONCERNS | 5 | 1 | `docs/plans/202611/logs/1052-gate-evidence-plan/plan-review-1.md`, `docs/plans/202611/logs/1052-gate-evidence-plan/plan-review-2.md`, `docs/plans/202611/logs/1052-gate-evidence-plan/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202611/logs/1052-gate-evidence-plan/plan-v2-reviewed.md`, `docs/plans/202611/logs/1052-gate-evidence-plan/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202611/logs/1052-gate-evidence-plan/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202611/logs/1052-gate-evidence-plan/plan-v1-draft.md`, `docs/plans/202611/logs/1052-gate-evidence-plan/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202611/logs/1052-gate-evidence-plan/related-deferrals.md`, `docs/plans/202611/logs/1052-gate-evidence-plan/related-failures.md`, `docs/plans/202611/logs/1052-gate-evidence-plan/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202611/logs/1052-gate-evidence-plan/plan-review-1.md`, `docs/plans/202611/logs/1052-gate-evidence-plan/plan-review-2.md`, `docs/plans/202611/logs/1052-gate-evidence-plan/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202611/logs/1052-gate-evidence-plan/plan-v2-reviewed.md`, `docs/plans/202611/logs/1052-gate-evidence-plan/plan-update-check.md` |

## Acceptance Scenario

### Narrative

Two real runs had the same tested commit, log path, failed-file count and displayed test name. The suite differed.

The approved dispatch names the handoff as its acceptance contract. This maps its opening observation to Narrative and its five Expected result cells to Success Criteria without recording a new owner answer.

### Success Criteria

1. The diagnostic identifies the original run and case or reports `unknown`.
2. One file reruns once and both original cases receive the result their identities establish.
3. Recognise genuine output by provenance. A real source edit continues to prevent comparison.
4. Keep the formal failure count, preserve its evidence and express what can be established.
5. Preserve numeric values, case ordering and caller behavior.

### Process Sketch

- **WHEN** a later real gate replaces the report at the original location **→ THEN** the diagnostic identifies the original run and case or reports `unknown`.
- **WHEN** two suites share one file and display name **→ THEN** one file reruns once and both original cases receive the result their identities establish.
- **WHEN** a gate writes a passing-only report, custom log or checkout-relative diagnostic result **→ THEN** output provenance distinguishes those files from real source edits.
- **WHEN** original evidence is missing, truncated or old **→ THEN** the formal count survives and the diagnostic states what is unknown.
- **WHEN** the caller omits the diagnostic option **→ THEN** the existing base comparison keeps its numeric values, case ordering and caller behavior.

### Concrete Example

**Setup:** A build manager has two genuine failed gate runs on the same tested commit. Their displayed case is `widget.test.js > displays value`; the original XML records `OriginalSuite`, and the later XML records `LaterSuite`.

**Steps:**

1. The original gate records its failure and the evidence it observed at completion.
2. A later gate replaces the report at the original location with the report for `LaterSuite`.
3. The manager requests the optional diagnostic for the original gate. The one-file runner reports only a passing `LaterSuite` case.

**Outcome:** The diagnostic retains `OriginalSuite` as the original identity and returns `unknown` for its unobserved rerun case. The formal gate still records `FAIL` with its original failure count.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A later real gate replaces the report at the original location. The class differs and the displayed test name is identical. | The diagnostic identifies the original run and case or reports `unknown`. |
| Two cases share one file and display name but belong to distinct classes. Both reruns pass. | One file reruns once and both original cases receive the result their identities establish. |
| A failing gate also writes a passing-only XML report, uses a custom log filename, or writes a checkout-relative diagnostic output that a later invocation reads. | Recognise genuine output by provenance. A real source edit continues to prevent comparison. |
| Some original evidence is missing, truncated or comes from an older receipt. | Keep the formal failure count, preserve its evidence and express what can be established. |
| The caller uses the existing base comparison without the diagnostic option. | Preserve numeric values, case ordering and caller behavior. |
| Cases have identical file, class and name, or an identity field is missing. | Preserve multiplicity. Attribute a result only when the available fields and one-to-one matching prove it; otherwise report `unknown`. |
| The checkout, a source file, a generated output or captured evidence changes during comparison. | Revalidate after the run, preserve observations and withhold a diagnostic PASS. |
| No JUnit report exists, the gate fails outside reported tests, or the tested Git object is unavailable. | Preserve the formal verdict and nullable count. Report unavailable evidence or source verification explicitly. |
| A tests-lock wait or a refused runner prevents the diagnostic run. | Retain the existing lock outcome and report no test verdict for that file. |

## Open Questions

No unresolved representation question blocks planning; the dispatch delegates that choice.

- **Assumption:** The held implementation will be reconciled with this plan by its original build worker after the manager lands the approved plan locally. The pinned plan base does not contain `--diagnose`; implementing only an incremental edit against that base would omit the existing diagnostic feature.
- **Assumption:** Local evidence in Git's private outbox may be absent after a clone, pruning or manual removal. The diagnostic must return `unknown` when its bound capture is unavailable; it cannot reconstruct it from a reused log path.
- **Assumption:** JUnit `file`, `classname` and `name` are the runner's available identity fields. If they cannot distinguish two occurrences, neither ordinal position nor a display label proves a rerun match.
- **Assumption:** Passing a diagnostic establishes the reported observations on a verified source snapshot. It does not establish a cause, clear the formal gate or authorize landing.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1052
```
