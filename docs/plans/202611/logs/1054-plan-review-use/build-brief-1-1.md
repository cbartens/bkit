# Brief: group 1 — Complete and recover interrupted reviewer reports

Plan: Interrupted reviewer recovery Implementation Plan

## Why and what

### Context & Goals

In `1008-plan-design-owner`, plan review 2 exhausted 100 turns with a partial Markdown report and no historical result JSON. One continuation completed it. The evidence is `.bkit/friction.jsonl`, key `review-agent-turn-limit/plan-review-2`, and the recovered `plan-review-2.md` and combined review row under `docs/plans/202611/logs/1008-plan-design-owner/`.

Current workflows consume Markdown directly through `steps finish`. An unfinished header already returns a targeted `reask`. A missing report returns exit 7, a body placeholder can return exit 1, and a valid header with absent report sections can pass. Complete reviews must advance once, while interrupted reviews receive one report-only continuation and remain unfinished if recovery fails.

### Narrative

The plan workflow launches its two reviewers and scope checker. Two finish and the third stops at its turn limit. The orchestrator retains the completed siblings and resumes the interrupted agent once to finish its existing report from collected evidence. It calls `steps finish` only after successful host completion. The engine checks the report's header, required sections, placeholders and findings before recording the combined review.

### Success Criteria

- A missing, empty or partial paired reviewer report produces the existing targeted `reask` without a `step-done` row or consumed review attempt.
- A report needs every section in its prompt's output template, with substantive content or the template's allowed `None` value. A valid header alone never completes a review.
- One continuation repairs the same report and retains its existing findings and the completed siblings' bytes. It keeps the current review round and normal verdict aggregation.
- A second interruption or an incomplete continuation takes the Failure Path. Host interruption prevents finishing even if an early challenge `FAIL` or a previous round's report looks valid.
- Design reviewers, plan reviewers, the co-dispatched plan scope checker and build challengers share the same bounded behavior. Other artifact errors retain their current rejection behavior.

### Out of Scope

- Raising agent turn caps, introducing result JSON files, changing findings severity or weakening the report validators.
- Recovery of unrelated artifact failures or new general-purpose agent scheduling infrastructure.

## Where it fits

- Group 1: Complete and recover interrupted reviewer reports — this group
  - TASK 1: Validate complete reviewer reports and return precise repair targets — open
  - TASK 2: Route one interrupted reviewer continuation before recording completion — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Validate complete reviewer reports and return precise repair targets
  - **READ:** `docs/architecture.md`: host and engine ownership and file placement.
  - **READ:** `docs/technology.md`: the existing Node, TypeScript and Vitest toolchain.
  - **READ:** `docs/security.md`: preserve artifact containment and untrusted-input boundaries.
  - **READ:** `docs/testing.md`: use the existing unit and filesystem fixture conventions.
  - **READ:** `docs/observability.md`: preserve diagnostics and no-write rejection behavior.
  - **READ:** `.bkit/core/engine/commands/workflow/challenge.ts`: reuse `reportSection` and `unfencedLines`.
  - **READ:** `.bkit/core/prompts/bkit-plan-review-1.md`: required review sections.
  - **READ:** `.bkit/core/prompts/bkit-plan-review-2.md`: required regression-review sections.
  - **READ:** `.bkit/core/prompts/bkit-plan-scope-check.md`: required scope-check sections.
  - **READ:** `.bkit/core/prompts/bkit-design-review-1.md`: required feasibility-review sections.
  - **READ:** `.bkit/core/prompts/bkit-design-review-2.md`: required operability-review sections.
  - **READ:** `.bkit/core/prompts/bkit-build-challenge-1.md`: required findings and early critical verdict behavior.
  - **READ:** `.bkit/core/prompts/bkit-build-challenge-2.md`: required findings and early critical verdict behavior.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: extend the existing paired report validation and repair route for the seven scoped agents.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: add deterministic missing, partial, repaired and ordinary completion cases and update affected sparse report fixtures.
  - **UPDATE:** `docs/testing.md`: record interrupted-review completion coverage.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: document the expanded full-report repair target without adding flags or result files.
  - **DONE WHEN:** The five new regression cases pass, all existing steps tests retain their assertions, invalid reports write no completion or attempt, repaired reports complete once, and path/file-kind/unrelated-artifact rejection stays intact. `pnpm build` produces matching `dist/`. A built `steps finish` run in a fresh scratch consumer refuses a partial reviewer report and succeeds after it is completed, with the report and status footprint inspected.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `re-asks for missing and empty reviewer reports without writing status` fails on those reports taking the general artifact refusal without the paired repair target.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `re-asks for a pending reviewer body beneath a final header` fails on a body placeholder taking the general gate refusal without the paired repair target.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `refuses header-only and truncated reports for every scoped reviewer` fails on structurally partial reports being accepted as completed reviews.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `requires nonempty unfenced reviewer sections` fails on empty or missing real sections passing completion.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `repairs one review in place and completes the original attempt once` fails on the initial missing or body-partial report lacking a targeted continuation before the repaired ordinary report can complete.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Route one interrupted reviewer continuation before recording completion
  - **READ:** `docs/architecture.md`: keep host state handling in workflows.
  - **READ:** `docs/testing.md`: use source-route audits and renderer parity checks.
  - **READ:** `docs/deployments.md`: verify the local compiled payload and feature worktree.
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: recover the interrupted current-round reviewer once and preserve sibling reports.
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: apply the same route to the design reviewers.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: apply the same route to the selected build challengers, including an interrupted early `FAIL`.
  - **UPDATE:** `.bkit/instructions.md`: keep shared recovery wording in its existing instruction store and synchronize it.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update its reviewer completion and recovery contract.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: describe checkpointed review bodies and successful current-dispatch completion at the existing stubbed-output contract.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: assert the route, one shared continuation allowance and failure before completion after another interruption.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/catalog-parity.test.ts`: verify delivered recovery semantics and artifact pairs across existing host and tracker renders.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** The two new route audits pass. The named fan-in steps finish only after successful current-dispatch completion and the existing full-report validation. Each dispatch has one continuation across host interruption and report repair, a second stop fails closed, and completed siblings remain untouched. Source catalogues agree, required instructions sync and upgrade rendering succeed, and the installed copies are regenerated once. Workflow and prompt word totals fit their ceilings. Stage the changed text before `pnpm bkit:text:ceiling lower` when a total shrinks, commit the lowered record with the change, and keep `pnpm bkit:text:ceiling check` green. Record the real gate exit status and the ordinary and interrupted deterministic fixture outcomes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bounds interrupted reviewer recovery before completion` fails on reviewer fan-in lacking the named current-dispatch interruption route and shared one-continuation boundary.
    - `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` `preserves interrupted reviewer recovery across host and tracker renders` fails on delivered variants lacking the bounded route and its same-report continuation.

<!-- bkit:task 2 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Reviewer completion validation and repair target | `.bkit/core/engine/commands/workflow/steps.ts` | Searched `PENDING`, `reask`, `bodyProblem`, `artifactProblem` and `verdict:end` in the workflow command sources and read their finish call chain. | `promptHeader`, `readHeader`, `placeholderLines`, `bodyProblem`, `artifactProblem` and the existing pre-write gate. | EXTEND | Route recoverable paired report problems through existing `reask` output and derive required sections from prompt output templates. |
| Bounded interrupted-review continuation | `.bkit/core/workflows/bkit-plan.md`, `.bkit/core/workflows/bkit-design.md` and `.bkit/core/workflows/bkit-build.md` | Searched the reviewer dispatches, wait/finish boundaries, `Finish`, `Resume` and the source workflow catalogue's Orchestrator contract. | Existing same-agent reask, report paths, step resume and Failure Path. | EXTEND | Add the named turn-limit route and share its allowance with report repair. |
| Shared recovery wording | `.bkit/instructions.md` | Read the shared wording authoring rules and searched workflow Finish wording and its store. | Existing instruction store and sync tool. | EXTEND | Register any wording carried verbatim by several workflows in its current home. |

Reuse Inventory rows left out: 2; Architecture entries left out: 0 — read them in docs/plans/202611/1054-plan-review-use-plan.md § Reuse Inventory and § Architecture & Component Changes.
