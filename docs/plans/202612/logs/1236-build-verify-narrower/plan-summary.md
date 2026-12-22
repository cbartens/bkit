Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 3 deferral(s) from this run remain open

## Decisions Taken Without You

- `951-holistic-base-last-clean-check`. Decided by step 3.
- `1236-p1-production-full`. Decided by step 3.
- `1236-p1-truthful-retained-coverage`. Decided by step 3.
- `1236-p1-existing-engine-and-verifier`. Decided by step 6, goal: Engine over agents.
- `1236-p1-full-expansion-recovery`. Decided by step 6, goal: Runs finish unattended.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1236-build-verify-narrower/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1236-build-verify-narrower/plan-v1-draft.md`, `docs/plans/202612/logs/1236-build-verify-narrower/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1236-build-verify-narrower/related-deferrals.md`, `docs/plans/202612/logs/1236-build-verify-narrower/related-failures.md`, `docs/plans/202612/logs/1236-build-verify-narrower/plan-related-issues.md` |
| plan-review | CONCERNS | 3 | 1 | `docs/plans/202612/logs/1236-build-verify-narrower/plan-review-1.md`, `docs/plans/202612/logs/1236-build-verify-narrower/plan-review-2.md`, `docs/plans/202612/logs/1236-build-verify-narrower/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1236-build-verify-narrower/plan-v2-reviewed.md`, `docs/plans/202612/logs/1236-build-verify-narrower/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1236-build-verify-narrower/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1236-build-verify-narrower/plan-v1-draft.md`, `docs/plans/202612/logs/1236-build-verify-narrower/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1236-build-verify-narrower/related-deferrals.md`, `docs/plans/202612/logs/1236-build-verify-narrower/related-failures.md`, `docs/plans/202612/logs/1236-build-verify-narrower/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1236-build-verify-narrower/plan-review-1.md`, `docs/plans/202612/logs/1236-build-verify-narrower/plan-review-2.md`, `docs/plans/202612/logs/1236-build-verify-narrower/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1236-build-verify-narrower/plan-v2-reviewed.md`, `docs/plans/202612/logs/1236-build-verify-narrower/plan-update-check.md` |

## Acceptance Scenario

### Narrative
As a maintainer, I want repeat reviews to cost less while still catching fixes that break earlier work or leave documentation stale. I want evidence from real changes before either kind of review narrows.
### Success Criteria
1. Every first group review and first whole-feature review retains full coverage, model and effort; all hosts preserve existing safeguards, gap reporting and decision pauses.
2. Eligible post-fix reviews assess prior gaps, the complete fix diff, associated planned checks and affected contracts or documentation. Eligible post-challenge reviews assess every new fix group and its wider effects, using only applicable initial log inputs with original evidence available for expansion.
3. A separately coordinated comparison uses identical real starting changes and Opus 5.5 high, independent review contexts and independent delivered-behavior assessment. It records missed confirmed defects, unnecessary repeat findings, extra rounds and total tokens through completion, including full expansion.
4. Each review type qualifies independently only with complete evidence, zero missed confirmed defects and fewer total tokens. Post-challenge qualification also requires demonstrated mechanical-gate-first routing. Inconclusive evidence keeps that type full.
5. After any separately approved rollout, weekly verification spend share falls without increased downstream challenge or test failures; absolute verification cost and comparable build exposure remain visible.
### Process Sketch
- WHEN the first group or whole-feature review runs → THEN it reviews full scope.
- WHEN a local correction fixes the prior gap → THEN the disabled candidate identifies newly checked work and retains applicable earlier evidence at its actual revision.
- WHEN a fix changes an earlier criterion or its impact is uncertain → THEN full review must finish before any passing result.
- WHEN a challenge adds accounted-for groups and tests → THEN every new obligation and its effects on earlier work receives fresh review.
- WHEN an earlier gap remains unresolved across rounds → THEN it remains in the selected scope.
- WHEN expansion is interrupted → THEN resume completes the persisted full obligation within existing limits.
- WHEN evidence or a review type's prerequisite is absent → THEN production remains full.
### Concrete Example
**Setup:** A maintainer has #1237's full Group 1 report `docs/plans/202612/logs/1237-shared-findings-engine/build-plan-verify-1-1.md` at `94b89c28ea15cecebc1b0c7200117161ff5a5e8c`. It accepts Task 1 and identifies two unresolved gaps in Tasks 2–3.

**Steps:**

1. The maintainer fixes the gaps at `eeb63d1aa174611b976a2728f51597e39ffc1c69` → the disabled selector binds the prior report, both exact revisions, complete intervening diff, planned checks and decisions.
2. The candidate assesses status binding, review-command integration and wider effects → its body names fresh checks at `eeb63d1aa174611b976a2728f51597e39ffc1c69` and retains only applicable parsing/merge evidence from `94b89c28ea15cecebc1b0c7200117161ff5a5e8c`, with the source report and the unchanged obligation/implementation as its reason. The existing `build-plan-verify-1-2.md` records a full PASS, not an observed candidate result.
3. If the fix changes that earlier parsing obligation, as in the design's earlier-criterion-break condition → retained coverage is invalidated and full review becomes mandatory, even if the plan edit is later reversed.
4. If that full review is interrupted → its pending obligation survives and resume finishes a full result before continuation.

**Outcome:** Existing artifacts make the evidence and fallback reconstructable. No candidate report ticks a production task or completes production holistic verification, and both production review types still run full.
### Edge Cases
The first six rows preserve the design's Key Edge Cases word for word.

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A local correction, a fix breaking an earlier criterion and a verified clean fix require real replay cases. | Candidate fixtures demonstrate the contract only; P-2 must establish real replay readiness separately. |
| Cross-group contract regressions and stale documentation require real cases, including previously missed cases with reconstructable history. An unchanged caller or document can be affected. | Review follows affected contracts and docs beyond changed paths; uncertain impact requires full expansion. |
| Missing reports, stale or non-ancestor baselines, unexplained plan changes or revisions to earlier obligations, incomplete diffs, intervening merges and uncertain impact invalidate eligibility or force full expansion. | The selector rejects reuse and gives a full-review reason. A truncated comparison cannot pass. |
| Unresolved earlier gaps remain in scope across multiple fix rounds; a later fix cannot silently drop them. | Selection preserves the full-to-current chain and every outstanding gap. |
| A full fallback must finish before passing. It preserves the existing attempt accounting, allowances and decision pauses. | Persist before expansion; only the matching completed full report clears the obligation. |
| One successful review type cannot qualify the other; an unavailable routing prerequisite keeps holistic review full. | No eligibility result or candidate report activates either production type; routing proof is external. |
| A tick is the only plan edit. | Accept it only with matching active-run evidence; a tick proves no coverage by itself. |
| A challenge adds groups, unique task IDs and test rows. | Every addition needs revision-matching findings and decisions, then fresh review. Reused IDs or modified earlier obligations force full. |
| An invalidating plan edit is reversed later. | Compare every intermediate revision and still require full review. |
| A zero-failure CONCERNS report omits a group. | It cannot establish a reusable clean baseline. |
| A coverage row is duplicated, contradictory, wrong-run, wrong-revision or unsupported. | Reject the union and require full review without ticking tasks. |
| Expansion handover is missing or a different report claims completion. | Restart full scope; do not clear the pending obligation or grant another attempt. |

## Open Questions

- **Q1 — Which candidate should the separately coordinated comparison evaluate first?** This asks how much earlier work the candidate initially reads, not whether it can pass with incomplete coverage.
  - A) Follow prior gaps and fix effects, expanding on uncertainty — fewer initial reads, with dependency discovery to validate.
  - B) Screen every criterion and documentation obligation first — broader orientation, with higher recurring read cost.
  - Recommended: A — Decision order step 7, carried from the design; neither candidate has measured dominance. Quality code out constrains any later adoption.
  - Default if unanswered: the plan assumes A as the disabled candidate and keeps production full. No comparison is scheduled.
- **Q2 — May implementation change the exact workflow and enforcement files listed in Sensitive-file changes?** Planning permission does not authorize editing their behavior.
  - A) Approve only the listed disabled candidate and enforcement changes — enables P-1 implementation while production verification remains full.
  - B) Request a revised file-level proposal — delays implementation and allows a narrower authorization.
  - Recommended: A — Decision order step 1, Sensitive files, requires exact owner approval; the recommendation does not supply it.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Assumption [check this first]:** Q34 A settles the planning target for fresh and retained evidence, not runtime adoption → treating it as runtime approval would weaken current PASS and task-ticking contracts. Source: input's 22 December owner answer and https://github.com/cbartens/bkit/issues/1236#issuecomment-7934563712, Decision order step 2.
- **Assumption [check this first]:** The existing context/report artifacts can persist a pending expansion before invocation and resume it without a new status event → if wrong, WS-2 cannot complete under the design's no-new-tracking constraint and the plan returns to the owner instead of inventing storage.
- **Assumption:** The design's recovery default stands: persist full-review obligation and resume full within existing limits; uncertain handover restarts full → an unsupported resume could silently omit required review. Decision order step 6, Runs finish unattended, from the design's settled recovery assumption.
- **Fact:** Current holistic verification precedes its mechanical gate, and `Tasks` feeds task ticking through `steps.ts` → #1271 is an external later qualification prerequisite, not P-1 backlog. Decision order step 3: `.bkit/core/workflows/bkit-build.md` Step 10; `.bkit/core/engine/commands/workflow/steps.ts` task-tick preparation.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1236
```

Or, to address the reasons first: `/bkit-plan #1236`
