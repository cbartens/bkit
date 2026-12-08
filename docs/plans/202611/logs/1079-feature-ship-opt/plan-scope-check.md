Verdict: CONCERNS
Failures: 2
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **SC-1 (plan edit) — Give each test-matrix behavior one accurate owner and verification surface.** In `plan-v1-draft.md` lines 105–106, the copied “No tracker or adoption declined” row assigns existing audit filing behavior to Task 6, and the “Empty, partially organised and customised installations” row assigns actual feature parents, delivery milestones, audit-template lookup and duplicate remote records to Task 6's offline `upgrade.integration.test.ts`. Line 117 then assigns the tracker portions to Task 11, while the adoption branch is implemented and checked by Task 7. The matrix therefore cannot establish which task proves each part of these required outcomes. Preserve the original issue descriptions as source requirements and add separately mapped verification rows for filesystem migration, missing-pointer audit behavior and live tracker alignment. Give every executable row its actual tier, target and single owning task, including an explicit live row for the empty/partial/customised tracker scenario. Also add the distinct canonical-map detector and tip behaviors exercised by Task 4's `tools.test.ts` and `catalogue.test.ts`, whose test targets are currently absent from the matrix. Completion means the table and runbook agree without relying on prose that changes a row's owner.
- **SC-2 (plan edit) — Complete capability-to-owner traceability in Reuse Inventory.** The narrow styled-diagram exception is introduced in Architecture at line 300 and Task 1 at line 424, but no inventory row names its existing owner `.bkit/core/.bkit/authoring.md`. The provider verification row at line 279 names only the two test files even though Task 9 permits runtime changes in `.bkit/core/engine/commands/workflow/tracker.ts`. Add or extend the corresponding rows to name these existing source owners, their verified searches and contracts, the `EXTEND` decision and owning task. For the conditional adapter change, identify the bounded required capability being verified and retain its evidence-based condition. Completion means both introduced capabilities trace from inventory to architecture and their runbook task without implying that a test file owns runtime behavior.

## OPTIONAL

- Clarify Task 11's two completion states. Its title says “Prepare and carry out”, while its `DONE WHEN` begins with the presence of release instructions and then hands execution to the release owner. Keep the authorized publication sequence, and give the post-publication acceptance record an explicit pending/completed state tied to the installed version and saved live evidence. This makes the existing requirement to keep the feature open easier to audit.
- State the consequence of each assumption being wrong in `Open Questions & Assumptions`. Several entries describe a chosen approach or an approved issue requirement without naming the failure it would cause. Keep settled requirements distinct from assumptions that need confirmation.

## OUT OF SCOPE

None.
