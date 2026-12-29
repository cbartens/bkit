Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Design Summary

## Verdict

CONCERNS

- design-spike: unsettled claims remain

## Decisions Taken Without You

- design.questions When should either scope be adopted after measurement?: settled as Consider each scope separately only after complete real cases show zero missed confirmed defects and lower completion tokens, with all prerequisites met. Adoption needs separate approval. — The accepted design starting point sets separate qualification conditions and requires the mechanical gate first for post-challenge review.; evidence docs/plans/202612/logs/1236-build-verify-narrower/design-input-1.md:146 (settled, LOCAL). Decided by step 3. Answer after close to override. (`docs/plans/202612/logs/1236-build-verify-narrower/design-settled-1.md`)
- design.questions How should an interrupted wider review resume without losing its obligation?: settled as Persist the full review obligation before expansion and resume it until complete within existing limits. Require a full restart if the evidence is uncertain. — Recoverable state preserves full coverage without requiring manual reconstruction or routine restarts.; evidence goal:Runs finish unattended (settled, LOCAL). Decided by step 6, goal: Runs finish unattended. Answer after close to override. (`docs/plans/202612/logs/1236-build-verify-narrower/design-settled-1.md`)
- design.questions What should happen when later weekly evidence is missing or a verifier miss is confirmed?: settled as Restore full review immediately for the affected type and require the designated maintainer to verify the restoration before narrowing can resume. — Full verification protects coverage while allowing builds to proceed during recovery.; evidence goal:Runs finish unattended (settled, LOCAL). Decided by step 6, goal: Runs finish unattended. Answer after close to override. (`docs/plans/202612/logs/1236-build-verify-narrower/design-settled-1.md`)
- design.questions When is the later comparison ready to schedule?: settled as Require exact complete usage records, isolated real cases with independent outcomes and preregistered repetitions within separately authorized resources. The comparison remains unscheduled. — The requested comparison measures total tokens through completion and actual missed defects. Estimated output and unverified historical snapshots cannot establish either outcome.; evidence docs/plans/202612/logs/1236-build-verify-narrower/design-input-1.md:24 (settled, LOCAL). Decided by step 3. Answer after close to override. (`docs/plans/202612/logs/1236-build-verify-narrower/design-settled-1.md`)

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| design-start-workflow | - | - | 1 | - |
| design-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1236-build-verify-narrower/design-input-1.md` |
| design-grill | - | - | 1 | `docs/plans/202612/logs/1236-build-verify-narrower/design-grill-1.md`, `docs/plans/202612/logs/1236-build-verify-narrower/design-input-1.md` |
| design-brainstorm-ideate | - | - | 1 | `docs/plans/202612/logs/1236-build-verify-narrower/design-brainstorm-ideate-1.md`, `docs/plans/202612/logs/1236-build-verify-narrower/design-brainstorm-ideate-2.md`, `docs/plans/202612/logs/1236-build-verify-narrower/design-brainstorm-ideate-3.md` |
| design-generate | - | - | 1 | `docs/plans/202612/logs/1236-build-verify-narrower/design-v1-draft.md` |
| design-review | CONCERNS | - | 1 | `docs/plans/202612/logs/1236-build-verify-narrower/design-review-1.md`, `docs/plans/202612/logs/1236-build-verify-narrower/design-review-2.md` |
| design-spike | CONCERNS | - | 1 | `docs/plans/202612/logs/1236-build-verify-narrower/design-spike.md` |
| design-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1236-build-verify-narrower/design-v2-reviewed.md` |
| design-organise | PASS | - | 1 | `docs/plans/202612/logs/1236-build-verify-narrower/design-v3-organised.md` |

## Resolved Findings

- design-review CONCERNS, resolved by design-apply-review

## Reassessed Findings

- design-spike: design impact addressed by design-apply-review; unsettled claims remain

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| design-start-workflow | - | - | - |
| design-worktree-setup | - | - | `docs/plans/202612/logs/1236-build-verify-narrower/design-input-1.md` |
| design-grill | - | 1 | `docs/plans/202612/logs/1236-build-verify-narrower/design-grill-1.md`, `docs/plans/202612/logs/1236-build-verify-narrower/design-input-1.md` |
| design-brainstorm-ideate | - | 1 | `docs/plans/202612/logs/1236-build-verify-narrower/design-brainstorm-ideate-1.md`, `docs/plans/202612/logs/1236-build-verify-narrower/design-brainstorm-ideate-2.md`, `docs/plans/202612/logs/1236-build-verify-narrower/design-brainstorm-ideate-3.md` |
| design-generate | - | 1 | `docs/plans/202612/logs/1236-build-verify-narrower/design-v1-draft.md` |
| design-review | CONCERNS | 1 | `docs/plans/202612/logs/1236-build-verify-narrower/design-review-1.md`, `docs/plans/202612/logs/1236-build-verify-narrower/design-review-2.md` |
| design-spike | CONCERNS | 1 | `docs/plans/202612/logs/1236-build-verify-narrower/design-spike.md` |
| design-apply-review | PASS | 1 | `docs/plans/202612/logs/1236-build-verify-narrower/design-v2-reviewed.md` |
| design-organise | PASS | 1 | `docs/plans/202612/logs/1236-build-verify-narrower/design-v3-organised.md` |

## Suggested Plans

### P-1: Disabled candidate and complete coverage lifecycle

Covers: WS-1 (Applicable evidence and complete comparison selection), WS-2 (Truthful coverage and mandatory full-review recovery), WS-3 (Disabled repeat-review candidate across hosts)
Requires: []

### P-2: Comparison readiness evidence

Covers: WS-4 (Usage and real-case replay readiness)
Requires: []

### P-3: Controlled comparison with separate per-type conclusions

Covers: WS-5 (Separately authorised paired comparison and independent qualification)
Requires: [P-1, P-2]

### P-4: Approved post-fix adoption with verified restoration

Covers: WS-6 (Conditional post-fix rollout and restoration)
Requires: [P-3]

### P-5: Approved post-challenge adoption with verified restoration

Covers: WS-7 (Conditional post-challenge rollout and restoration)
Requires: [P-3]


## Open Questions

- No trial results, measured savings or adoption authorization exist in this draft. Both scopes remain full. Zero observed misses in a limited corpus cannot establish a universal regression guarantee.
- The supplied input has no settled owner answers. Q1–Q3 remain manager assumptions with the provenance recorded in Decisions; no departure is proposed.
- A reconstructable stale-documentation candidate is the [historical holistic report](../1169-cut-hardening-stops/build-plan-verify-holistic-1-3.md), which reports later Tasks 17 and 14 contradicting earlier changelog/provider statements. Its graph drift is a separate mechanical failure. Verify original snapshots and challenge provenance before using it as a post-challenge case; this candidate supplies no trial result.
- Large shared-contract changes may force frequent expansion; report reason, affected groups and completion tokens. Missing history, changed plans, rebases and intervening merges restore full review rather than reusing a misleading diff or stale counts. This also addresses the supplied cross-feature diff incident #1298.
- Handover requires evidence paths, revisions and coverage reasoning another operator can reconstruct. Missing provenance restores full review; a short summary never replaces the underlying source.
- Independent adjudication, exact usage records and representative real snapshots depend on later coordination. Missing records make the relevant comparison inconclusive. The routing work remains a separately verified prerequisite, regardless of trial outcome.
- [The spike](design-spike.md) leaves all five substantive claims BLOCKED, with no DISPROVEN claim and no design impact. Claim 1's retained-coverage lifecycle proof belongs to question 2; claims 2 and 3's independent coverage/cost comparisons and routing proof follow the settled adoption assumption; claims 4 and 5's exact accounting and isolated real-case reconstruction follow the settled readiness assumption. The local probes establish only current verifier-before-gate ordering, the documented usage estimate and availability of candidate files/commit objects. They establish no safe retained coverage, coverage equivalence, savings, exact accounting or replay readiness.

- **Settled adoption assumption — When should either scope be adopted after measurement?** Consider each scope separately only after complete real cases show zero missed confirmed defects and lower completion tokens, with all prerequisites met. Adoption needs separate approval. Step: 3. Evidence: [settled questions](design-settled-1.md), citing `design-input-1.md:146`. This settles the conditions for consideration, not activation; an owner answer overrides it.
- **Settled recovery assumption — How should an interrupted wider review resume without losing its obligation?** Persist the full review obligation before expansion and resume it until complete within existing limits. Require a full restart if the evidence is uncertain. Step: 6, Runs finish unattended. Evidence: [settled questions](design-settled-1.md), `goal:Runs finish unattended`. Recoverable state preserves full coverage without manual reconstruction or routine restarts; an owner answer overrides it.
- **Settled restoration assumption — What should happen when later weekly evidence is missing or a verifier miss is confirmed?** Restore full review immediately for the affected type and require the designated maintainer to verify the restoration before narrowing can resume. Step: 6, Runs finish unattended. Evidence: [settled questions](design-settled-1.md), `goal:Runs finish unattended`. Full verification protects coverage while builds proceed during recovery; an owner answer overrides it.
- **Settled readiness assumption — When is the later comparison ready to schedule?** Require exact complete usage records, isolated real cases with independent outcomes and preregistered repetitions within separately authorized resources. The comparison remains unscheduled. Step: 3. Evidence: [settled questions](design-settled-1.md), citing `design-input-1.md:24`. Estimates and unverified historical snapshots cannot establish total completion tokens or actual missed defects; an owner answer overrides it.

- **Open question 1: Which candidate should the separately coordinated trial evaluate first?**

  A) Follow prior gaps and fix effects, expanding on uncertainty — fewer initial reads, with dependency discovery to validate.

  B) Screen every criterion and documentation obligation first — broader orientation, with higher recurring read cost.

  Recommended: A — step 7, because neither has measured dominance; it avoids recurring inventories while preserving full fallback. Quality code out remains the adoption constraint.

  Default if unanswered: Prepare A as the candidate; keep production full and execute no paid trial without separate coordination.

- **Open question 2: How should a future passing report represent earlier evidence that still applies?**

  A) Distinguish checks made now from retained evidence and validate complete coverage from both — supports narrowing, but changes the meaning consumed at task ticking and holistic completion.

  B) Require every passing report to freshly recheck every task and group — preserves today's reporting semantics, but prevents the intended scope saving.

  Recommended: A — step 7 recommends explicit retained coverage because neither option establishes measured end-state dominance yet. Step 1 forbids fictitious coverage under either choice. The proposed contract keeps the existing machine headers, uses existing report body sections for fresh/retained/unresolved coverage and rejects unsupported unions. Before implementation, trace every reader through resume, no-plan conversion, group and holistic loops, remediation, task ticks and Decision Pause, and update validation and all host renders together. Before activation, exercise changed plans, multiple fix rounds, missing reports and resume across every host render. Spike claim 1 remains BLOCKED until those lifecycle checks prove complete, truthful coverage.

  Default if unanswered: Preserve current report semantics and full production verification. Trial observations cannot tick tasks or satisfy the current all-group PASS rule.

## Risks and Action Items

None

## Recommended Next Step

```text
File the Suggested Plans issues, then /bkit-plan <first root plan's new issue>
```

Or, to address the reasons first: `/bkit-design #1236`
