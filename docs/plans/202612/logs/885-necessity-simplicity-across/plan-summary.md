Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 3 deferral(s) from this run remain open

## Decisions Taken Without You

None

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/885-necessity-simplicity-across/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/885-necessity-simplicity-across/plan-v1-draft.md`, `docs/plans/202612/logs/885-necessity-simplicity-across/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/885-necessity-simplicity-across/related-deferrals.md`, `docs/plans/202612/logs/885-necessity-simplicity-across/related-failures.md`, `docs/plans/202612/logs/885-necessity-simplicity-across/plan-related-issues.md` |
| plan-review | CONCERNS | 4 | 1 | `docs/plans/202612/logs/885-necessity-simplicity-across/plan-review-1.md`, `docs/plans/202612/logs/885-necessity-simplicity-across/plan-review-2.md`, `docs/plans/202612/logs/885-necessity-simplicity-across/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/885-necessity-simplicity-across/plan-v2-reviewed.md`, `docs/plans/202612/logs/885-necessity-simplicity-across/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/885-necessity-simplicity-across/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/885-necessity-simplicity-across/plan-v1-draft.md`, `docs/plans/202612/logs/885-necessity-simplicity-across/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/885-necessity-simplicity-across/related-deferrals.md`, `docs/plans/202612/logs/885-necessity-simplicity-across/related-failures.md`, `docs/plans/202612/logs/885-necessity-simplicity-across/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/885-necessity-simplicity-across/plan-review-1.md`, `docs/plans/202612/logs/885-necessity-simplicity-across/plan-review-2.md`, `docs/plans/202612/logs/885-necessity-simplicity-across/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/885-necessity-simplicity-across/plan-v2-reviewed.md`, `docs/plans/202612/logs/885-necessity-simplicity-across/plan-update-check.md` |

## Acceptance Scenario

### Narrative

Ask “What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?” when writing or reviewing work. Judge the number of moving parts in the finished system and present the trade-offs to the owner for a decision. [Owner’s scope decision, 25 November](https://github.com/cbartens/bkit/issues/885#issuecomment-7154617094)

### Success Criteria

- [ ] One rule in `.agents/rules.md` § Basic Principles owns the question. The issue-shape guide, issue forms and issue audit call for a “Smallest fix” line and a line distinguishing a problem seen on a real run from one found by reading code. When a plan comes directly from an issue, `@bkit-build-plan-convert` carries the smallest fix into the plan.
- [ ] In the existing design Grill, a smaller fix becomes the first question for the owner to choose between it and the issue as written. In design review, `@bkit-design-review-1` raises a caveat for a part that serves no success criterion or guards a case nobody has seen.
- [ ] Both build challengers rate a finding `LOW` when no real path produces its input today. The existing handling of `LOW` findings applies.
- [ ] For a plan without a design, the first entry in `Alternative Approaches & Recommendations` names the smallest approach, what it leaves out, what it gives up and whether the plan takes it. If the plan goes larger without a prior owner decision, `@bkit-plan-generate` puts the choice in `Open Questions & Assumptions`. If `@bkit-plan-review-1` finds a smaller alternative that meets every success criterion, it raises a finding. A plan with a design follows and cites that design.

### Process Sketch

- **WHEN** an author records the issue → **THEN** its smallest fix and real-run or code-reading evidence travel together.
- **WHEN** the existing design interview finds a smaller fix → **THEN** that choice leads the owner's existing question batch.
- **WHEN** a design contains an unsupported part → **THEN** the existing first design reviewer raises a caveat.
- **WHEN** an issue reaches planning without a design → **THEN** the first alternatives entry records the smallest approach, omissions, trade-offs and adoption, and an undecided larger choice reaches the existing owner confirmation.
- **WHEN** a build challenger finds an input no real path produces today → **THEN** the finding is `LOW` and follows existing handling.
- **WHEN** an owner has already decided or a design exists → **THEN** the next phase cites and carries that answer instead of reopening it.
- **WHEN** the manager needs the same choice → **THEN** the issue's smallest-fix evidence is the handoff to the separately owned manager work.

### Concrete Example

**Setup:** An owner brings an issue to bkit. Its author has recorded the observed problem, the smallest fix and its trade-offs; the nine existing cases illustrate the kinds of unnecessary additions this question catches.

**Steps:**

1. The author fills the issue's “Smallest fix” and evidence lines → the next workflow receives the candidate and whether the problem was observed or inferred.
2. The owner runs design → a smaller fix, when present and undecided, is the first choice in the existing interview; the first design reviewer checks unsupported parts.
3. The owner runs plan with that design, or directly from the issue → the plan cites the design's decision, or records its smallest approach and asks about an undecided larger choice in the existing open questions.
4. The approved plan reaches build → both challengers classify a finding whose input has no current real path as `LOW`, using the existing handling.

**Outcome:** The owner sees the necessary choice and trade-offs once at the appropriate existing approval point. Later phases preserve the answer and required behavior, tests, safeguards and observability.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Smallest means the fewest moving parts once it is built, not the fewest lines changed. | Preserve “End-state over diff-size” and “Completeness over shortcuts” when judging an alternative. |
| Suggest, never decide. | Present an undecided smaller fix to the owner at the existing approval point; no agent cuts scope by itself. |
| A design or prior owner answer already decided the approach. | Carry and cite the decision; do not repeat the evaluation as a new owner question. |
| A plan has no design and its issue lacks the new fields. | Evaluate the smallest approach in the existing alternatives section; put an undecided larger choice in existing open questions. |
| A plan is written straight into an issue. | Conversion preserves its smallest-fix and evidence information without creating a parallel approval stage. |
| A design part serves no success criterion, or guards a case nobody has seen. | The first design reviewer raises the approved caveat; it does not delete the part automatically. |
| A finding's input has no current real path. | Both challengers rate it `LOW`; existing handling applies. |
| A problem was found by reading code, but a real current sequence produces it. | Record that distinction and assess the real sequence; code-reading discovery alone does not require a `LOW` rating. |
| The manager needs to present a smaller fix. | Preserve the issue evidence for the separate manager issue; this plan adds no manager implementation. |
| A smaller fix drops required behavior, tests, safeguards or observability. | Reject it as an approach that fails the approved outcomes. |

## Open Questions

None. The 25 November owner decision settles the question, placement, evidence and exclusions, and the 9 December body carries those decisions forward. The plan requires the existing human confirmations below; it adds no approval stage and assumes no permission to implement the separately owned manager work.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #885
```

Or, to address the reasons first: `/bkit-plan #885`
