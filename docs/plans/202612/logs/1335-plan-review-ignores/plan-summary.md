Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- plan-review CONCERNS
- 3 deferral(s) from this run remain open

## Decisions Taken Without You

None

## Manager Unsticks

Episodes: 1 (1 commit row).

<!-- prettier-ignore -->
| Episode | Step | Effort | Model | Commits | Files | Why |
| --- | --- | --- | --- | --- | --- | --- |
| `2026-12-22T02:54:16Z` | plan-apply-review | medium → high | gpt-6.3-astra → gpt-6.3-astra | `:/^docs.1335-plan-review-ignores.: apply owner answers for P1-9 bkit` | `docs/plans/202612/logs/1335-plan-review-ignores/plan-v2-reviewed.md` | P1-9 lacked an authorized acceptance contract in attempt 1. The owner has now adopted Q1 A and answered Q2 and Q3 directly. |

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1335-plan-review-ignores/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1335-plan-review-ignores/plan-v1-draft.md`, `docs/plans/202612/logs/1335-plan-review-ignores/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1335-plan-review-ignores/related-deferrals.md`, `docs/plans/202612/logs/1335-plan-review-ignores/related-failures.md`, `docs/plans/202612/logs/1335-plan-review-ignores/plan-related-issues.md` |
| plan-review | CONCERNS | 9 | 1 | `docs/plans/202612/logs/1335-plan-review-ignores/plan-review-1.md`, `docs/plans/202612/logs/1335-plan-review-ignores/plan-review-2.md`, `docs/plans/202612/logs/1335-plan-review-ignores/plan-scope-check.md` |
| plan-apply-review | PASS | - | 2 | `docs/plans/202612/logs/1335-plan-review-ignores/plan-v2-reviewed.md`, `docs/plans/202612/logs/1335-plan-review-ignores/plan-update-check.md` |

## Resolved Findings

None

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1335-plan-review-ignores/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1335-plan-review-ignores/plan-v1-draft.md`, `docs/plans/202612/logs/1335-plan-review-ignores/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1335-plan-review-ignores/related-deferrals.md`, `docs/plans/202612/logs/1335-plan-review-ignores/related-failures.md`, `docs/plans/202612/logs/1335-plan-review-ignores/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1335-plan-review-ignores/plan-review-1.md`, `docs/plans/202612/logs/1335-plan-review-ignores/plan-review-2.md`, `docs/plans/202612/logs/1335-plan-review-ignores/plan-scope-check.md` |
| plan-apply-review | FAIL | 1 | `docs/plans/202612/logs/1335-plan-review-ignores/plan-v2-reviewed.md`, `docs/plans/202612/logs/1335-plan-review-ignores/plan-update-check.md` |
| plan-apply-review | PASS | 2 | `docs/plans/202612/logs/1335-plan-review-ignores/plan-v2-reviewed.md`, `docs/plans/202612/logs/1335-plan-review-ignores/plan-update-check.md` |

## Acceptance Scenario

### Narrative
I choose whether a build asks me to review its plan. The build follows that setting, and ship and local landing report every open assumed accept and proceed without asking me again.
### Success Criteria

1. An enabled, attended build asks once about plan review; in a managed run the manager relays the question and only the owner answers.
2. A disabled or headless build continues with the plan recorded as unreviewed, retaining its issue summary, CONCERNS verdict and unreviewed-plan count.
3. Ship and local manager landing never ask about assumed accepts; both report every open item, and ship writes a needs-decision deferral for each unconfirmed item before continuing through existing merge safeguards.
4. New plan settings and run records contain ask only; resumed legacy runs and manifests with the retired key preserve the correct ask, while ship.merge settings and retries remain unchanged.
5. A revised manual manager prompt is prepared and, after separate authorization, published on #260 and read back to verify the conditional build hold and report-only landing instructions.

### Process Sketch
- WHEN a managed build reaches plan review with ask enabled → THEN the worker holds and the manager relays the question to the owner.
- WHEN a managed build reaches plan review with ask disabled → THEN it records an assumed accept and continues without owner review.
- WHEN ship reaches unconfirmed assumed accepts → THEN it lists and defers each item and continues without another question.
- WHEN a manager lands locally → THEN it reports all open assumed accepts and lands without holding.
- WHEN an existing run resumes after upgrading → THEN its saved ask value still decides plan review.
- WHEN merge retries are exhausted → THEN the existing merge-specific ask and retry policy still applies.
### Concrete Example
**Setup:** The owner has a managed build with `build.plan.ask: false` and a plan without owner review, matching the issue's ship reproduction.

**Steps:**

1. The worker reaches build plan review and records `Accept (assumed)`.
2. The build continues and reports that the plan was not reviewed by the owner.
3. The owner runs ship in a session.
4. Ship lists the unreviewed plan, writes its `needs-decision` deferral and continues through the existing merge gates.

**Outcome:** There is no second owner question, and the plan remains visibly unreviewed.
### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Build run by the owner, ask true | Asks once at plan review. |
| Build run by the owner, ask false | Records the plan as not reviewed by the owner and carries on. |
| Build in a managed run, ask true | The worker holds and tells the manager. The manager asks the owner. |
| Build in a managed run, ask false | Records the plan as not reviewed by the owner and carries on. The manager only reports it. |
| Manager landing on local dev | Never asks. Reports unreviewed plans and lands. |
| Ship | Never asks. Lists unreviewed plans in its summary and merges. |
| Headless runs (GitHub Actions) | Nobody can answer there, so they behave as `ask: false`. |
| Older run saved a plan max alongside ask | Preserve the saved ask, ignore the unused max, and do not reread a changed package setting on resume. |
| Old package retains plan maxAttempts, including an invalid value | Ignore that retired field; validate ask independently. |
| No assumed items, or already owner-confirmed plan | Write no new deferral for it and ask no question. |
| Repeated ship listing | Reuse each item's deferral key, retain provenance and do not invent owner acceptance or a test exception. |
| Deferral command fails | Keep its nonzero failure route; do not silently proceed as though the deferral succeeded. |
| Numeric route or grant requested for plan | Return the existing usage error before numeric arithmetic; append no allowance row. |
| All-points max output | Keep plan ask-only and numeric limit fields for every loop point. |
| Malformed plan ask with an invalid retired limit | Report the malformed ask with the ask-only default; ignore the retired limit. |
| Merge retry setting | Preserve both `ship.merge.ask` and `ship.merge.maxAttempts`, including frozen values and allowance behavior. |

## Open Questions

- **Assumption:** Old run rows may retain `max`, but a valid saved boolean is authoritative independently of it → requiring the old max would make resumed runs reread package settings or lose their plan ask.
- **Assumption:** Publishing a replacement manager prompt requires separate direct authorization during delivery → repository changes alone cannot correct an already copied manual manager prompt. Task 5 prepares it and records the authorized publication/read-back handoff; this plan run posts nothing.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1335
```

Or, to address the reasons first: `/bkit-plan #1335`
