# Design Brainstorm & Ideas

Lens: Risk premortem — failure modes, scale, time, handover.

## Approach A — Expand when the evidence boundary breaks ⭐ Recommended

Use prior verified evidence for unchanged work, review the unresolved gaps and fix diff with their affected contracts and documentation, and immediately require full verification when that boundary cannot be justified.

Decision order step 3 decides the measurement and independent adoption gates: the supplied input explicitly requires comparison on real changes and separate qualification for post-challenge review. Step 6, goal **Runs finish unattended**, supports immediate expansion, following manager assumption Q1. **Quality code out** remains the earlier goal: missing evidence retains full review. This recommends a design to evaluate, not immediate activation.

### Premortems

<!-- prettier-ignore -->
| Scenario | What breaks | Observability | Recovery |
| --- | --- | --- | --- |
| 10x scale | Shared workflow contracts cause most narrow reviews to expand, multiplying reads and tokens. A small diff can affect every host. | Measure expansion frequency, reasons, affected groups and total tokens through completion, including the full review. Compare each review type separately. | Complete the full review and retain full scope for the class that fails qualification. Never count the abandoned narrow pass as the only cost. |
| 6 months later | A stale baseline, amended task, restart or rebase makes inherited evidence appear current. Log trimming drops a still-active decision. | Each comparison records exact before/after revisions, prior report, plan version and the source of relevant decisions. Missing or non-ancestor evidence is visible as an expansion reason. | Re-establish coverage with full verification. Resume against the current plan and current run, using existing routing and limits. |
| On-call at 3am | A narrow PASS conceals an omitted earlier criterion; another operator cannot tell which work was checked. | The existing report body distinguishes checks performed now, prior evidence relied on and expansion. A full fallback has an identifiable final result. | Treat incomplete scope evidence as unresolved and run full verification before passing. Existing remediation and Decision Pause semantics remain authoritative. |
| Author leaves | “Affected contract” becomes tribal knowledge, and future maintainers narrow by filenames alone. | Real cases show a changed component, its unchanged callers, affected earlier criteria and stale documentation. Report links permit reconstruction without the author's explanation. | Use full review where the impact cannot be reconstructed. Update the scope guidance from the independently confirmed miss before considering qualification again. |

### Risk-mitigation guidance

- Define the candidate read set from the previous report's unresolved gaps, the exact fix diff, associated planned checks, affected cross-group contracts and documentation. An untouched file can still be affected.
- Include applicable accepted decisions and test-first evidence. Preserve gap logging, test-loosening handling and human decision boundaries.
- Expand for unexpected impact, incomplete diff coverage, missing baseline evidence, changed criteria or uncertain dependency reach. Expansion requires the full result; it never grants extra remediation attempts or bypasses existing pauses.
- Keep every first group review full. Keep first holistic coverage full; post-challenge narrowing requires its own successful trial and the separately delivered gate-first routing prerequisite.
- Treat log trimming as selecting relevant evidence with source pointers, not deleting original evidence or substituting a lossy summary for a live decision.

## Approach B — Make every repeat review account for unchanged obligations

Give the repeat reviewer a compact list of the group's or feature's obligations, explicitly marking which rely on prior evidence, then deepen the review only for gaps and affected obligations; use the same expansion and adoption rules as Approach A.

This reduces the risk of forgetting an earlier contract but adds a repeated whole-scope inventory. Decision order step 7 leaves the trade-off open pending measurement: the inventory could catch more boundary mistakes, but its maintenance and token cost could erase the saving. It cannot win merely because its report appears more complete.

### Premortems

<!-- prettier-ignore -->
| Scenario | What breaks | Observability | Recovery |
| --- | --- | --- | --- |
| 10x scale | The inventory grows with every group, and checklist scanning becomes most of the review. | Record inventory input tokens, review tokens, expansions and extra rounds alongside confirmed misses. | Retain full review if total cost does not improve. Avoid adding an independent dependency database to make the approach viable. |
| 6 months later | Inventory entries drift from the plan, or “unchanged” becomes a permanent label after a contract changes. | Check each carried entry against the current plan and its source report. Expose missing or changed criteria instead of silently dropping them. | Invalidate affected prior evidence and expand. Reconstruct the inventory from current existing artifacts. |
| On-call at 3am | A reviewer copies prior satisfied statuses without checking whether the fix invalidated them. | Every retained obligation names its evidence and the impact assessment. Independent assessment compares delivered behaviour, not the number of checked boxes. | Require full review when an inherited status lacks support. Keep the current unresolved-gap verdict until sufficient evidence exists. |
| Author leaves | Maintaining the inventory becomes a second planning system, with unclear ownership. | Each entry points to a canonical task or contract; no free-standing duplicate acceptance criteria. | Remove unsupported duplication and return to canonical plan/report evidence and full verification. |

### Risk-mitigation guidance

- Layer a short inventory onto existing report sections and supplied context only if the trial shows it improves detection or reduces recovery cost.
- Preserve one home per criterion in the plan. Use pointers rather than copying entire task blocks into a new maintained catalog.
- Apply Approach A's immediate expansion triggers, unchanged safeguards and independent adoption gates.
- Measure inventory construction as part of the candidate's cost, including any additional agent turns. A shorter verifier prompt alone is not a saving.

## Approach C — None

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| Recommend Approach A for the controlled comparison. | Approach B's complete obligation inventory; activate narrowing immediately. | Step 3: the input requires evidence before adoption. Step 7: A is the recommendation between unmeasured candidates because it avoids a second maintained inventory; its safety and savings remain to be demonstrated. |
| Carry Q1-Q3 as manager assumptions, not owner approval. | Attribute them to the owner or treat draft acceptance as settled. | Step 2: the input explicitly records their provenance and provisional status. No departure is proposed. |
| Qualify group re-checks and post-challenge reviews separately. | A combined score allowing one review type to mask the other's misses. | Step 3: distinct success criteria and the routing prerequisite. Incomplete evidence keeps that type full. |
| Count full fallback and all follow-on repair/review rounds. | Compare only the initial narrow and full calls. | Step 3: Q1 and the issue require cost through completion. Otherwise escalation hides the candidate's principal cost. |
| Retain first checks, gap format, Decision Pause and test gates. | Skip holistic between challenge rounds or alter model/effort. | Step 1 excludes those scope changes. Step 2 preserves `951-test-what-changed-full-suite-once`, `951-build-holistic-allowance-every-limit-2` and `951-holistic-base-last-clean-check` in the supplied decision extract. Changed-test scope is not permission to shrink semantic review. |
| Design the later trial now; execute no trial here. | Switch providers or use model estimates as evidence. | Step 1: the session expressly limits this run to design. The controlled Opus 5.5 high trial needs separate coordination. |

## Cross-Approach Risks

- **Comparison contamination:** The two review arms must start from identical real snapshots and matching model/effort, without seeing each other's findings. Freeze initial findings before independent adjudication and separate follow-on repair paths. Delivered-behaviour checks establish confirmed defects; the full reviewer is not infallible ground truth.
- **Unrepresentative evidence:** Include a local correction, a fix breaking an earlier criterion, a clean fix, a cross-group regression and stale documentation, using real cases including the previously missed categories. Register available cases, unresolved evidence and the completion rule before execution. A missing category or unresolved disagreement makes the result inconclusive. Zero observed misses in a small corpus does not prove universal coverage.
- **Misleading economics:** Report missed confirmed defects, unnecessary repeat findings, extra rounds and total tokens through completion for each arm and review type. Include construction, expansion, retries and follow-on review cost. Keep trial-only adjudication cost separately visible and disclose how shared checks are attributed. Weekly spend share alone can fall because unrelated work rises; inspect absolute verification cost and downstream failures alongside it.
- **Report contract mismatch:** `.bkit/core/prompts/bkit-build-plan-verify.md` currently defines `Tasks` as tasks judged satisfied and refuses holistic PASS when group coverage differs from the plan. The final design must explain truthful retained evidence versus checks performed now and trace report consumption before any later implementation. Do not fill untouched task IDs or group counts merely to satisfy parsing. Preserve the gap log contract.
- **Repository versus ledger drift:** `related-decisions.md` records `1000-step-9-shared-verify-and-holistic-remediation`, while the current workflow still references Step 10 remediation sub-step 8. Resolve the applicable checkout contract during detailed design; do not import a ledger description as executable current behaviour. This brainstorm proposes no unrelated repair.
- **Independent prerequisites:** Post-challenge narrowing remains disabled without demonstrated gate-first routing from the separate routing work. This issue neither implements that routing nor closes its dependency through a measurement claim.
- **Evidence exposure:** `docs/security.md` treats diffs, logs and retrieved text as untrusted evidence. Preserve those boundaries when selecting shorter inputs, and keep consumer identifiers and secrets out of tracked trial records.
- **Handover and rollback:** Store case revisions, scope decisions, adjudication evidence and cost attribution in existing run artifacts. A confirmed missed defect or incomplete evidence retains or restores full verification for the affected review type. No extra tooling or tracker issue is required by this proposal.
