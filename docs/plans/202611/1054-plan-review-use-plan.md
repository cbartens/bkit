# Interrupted reviewer recovery Implementation Plan

> [!CAUTION]
> **Purpose:** Build the bounded reviewer recovery and completion validation requested by the issue.
>
> **Rules:**
>
> - Follow `.bkit/authoring.md` § All Agent-Read Files and § Docs.
> - Keep the build local with `publish=false` and finish with the held close.

## Context & Goals

In `1008-plan-design-owner`, plan review 2 exhausted 100 turns with a partial Markdown report and no historical result JSON. One continuation completed it. The evidence is `.bkit/friction.jsonl`, key `review-agent-turn-limit/plan-review-2`, and the recovered `plan-review-2.md` and combined review row under `docs/plans/202611/logs/1008-plan-design-owner/`.

Current workflows consume Markdown directly through `steps finish`. An unfinished header already returns a targeted `reask`. A missing report returns exit 7, a body placeholder can return exit 1, and a valid header with absent report sections can pass. Complete reviews must advance once, while interrupted reviews receive one report-only continuation and remain unfinished if recovery fails.

## Acceptance Scenario

### Narrative

The plan workflow launches its two reviewers and scope checker. Two finish and the third stops at its turn limit. The orchestrator retains the completed siblings and resumes the interrupted agent once to finish its existing report from collected evidence. It calls `steps finish` only after successful host completion. The engine checks the report's header, required sections, placeholders and findings before recording the combined review.

### Success Criteria

- A missing, empty or partial paired reviewer report produces the existing targeted `reask` without a `step-done` row or consumed review attempt.
- A report needs every section in its prompt's output template, with substantive content or the template's allowed `None` value. A valid header alone never completes a review.
- One continuation repairs the same report and retains its existing findings and the completed siblings' bytes. It keeps the current review round and normal verdict aggregation.
- A second interruption or an incomplete continuation takes the Failure Path. Host interruption prevents finishing even if an early challenge `FAIL` or a previous round's report looks valid.
- Design reviewers, plan reviewers, the co-dispatched plan scope checker and build challengers share the same bounded behavior. Other artifact errors retain their current rejection behavior.

### Concrete Example

Two completed plan reports contain four and two findings. Review 2 stops with one saved finding and a `PENDING` section. The continuation fills its remaining sections and finalizes six findings. The combined result is one `CONCERNS` row with 12 findings on the same attempt. An unfinished continuation writes no combined row.

### Edge Cases

- The report is absent, empty, header-only, missing its last section or has an empty section.
- The header is final while its body still contains a placeholder.
- A build challenger sets `FAIL` when it finds a critical issue, then reaches its limit before finishing.
- A new review round reuses a filename containing the previous round's completed report. Successful completion of the current dispatch remains required.
- An artifact escapes the working directory, names a directory, or is an unrelated required artifact. These errors keep their existing refusal and never become permission to ask a reviewer to write there.

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Missing and empty paired reviewer reports return their own targeted reask and leave the status unchanged. | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 1 |
| A final header with a body placeholder returns the paired reviewer for repair. | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 1 |
| Header-only and missing-section reports refuse completion for the scoped reviewer family. | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 1 |
| Empty required report sections refuse completion while quoted or fenced heading text cannot satisfy them. | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 1 |
| A rejected review repaired in place retains saved findings and completed siblings, then produces one ordinary combined completion on the original attempt. | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 1 |
| Design, plan and build recovery instructions require successful current-dispatch completion before their reviewer finish and allow one continuation shared with validation repair. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| Rendered host and tracker variants preserve the interrupted-review route, its failure boundary and the same artifact pairs. | Unit | `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` | 2 |
| continues after a successful finish repair in every phase | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |

## Open Questions & Assumptions

- The existing Markdown report and `reask` contract are the completion boundary. Reuse them for this failure mode.
- Scope the added reviewer behavior to `bkit-plan-review-1`, `bkit-plan-review-2`, `bkit-plan-scope-check`, `bkit-design-review-1`, `bkit-design-review-2`, `bkit-build-challenge-1` and `bkit-build-challenge-2`.
- Host return state is needed to identify a turn-limit interruption. Markdown validation proves structural completion and the host proves that the current dispatch finished. A workflow resume follows the existing step resume contract and dispatches its current review again when it has no completed step row.
- Each reviewer dispatch gets one continuation across host interruption and report validation. Preserve that allowance when rechecking the finish block in the same dispatch.
- No owner decision remains open for this implementation plan.

## Out of Scope

- Raising agent turn caps, introducing result JSON files, changing findings severity or weakening the report validators.
- Recovery of unrelated artifact failures or new general-purpose agent scheduling infrastructure.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Path and sections used | Coverage | Gap | Action |
| --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` § Containers, Package boundaries and File placement | Defines host and CLI ownership, source files, generated mirrors and test placement. | None. | Keep validation in `steps.ts` and interruption handling in workflow sources. |
| Technology | `docs/technology.md` § Stack and Conventions | Defines Node, TypeScript, Vitest, canonical sources and compiled output. | None. | Reuse the existing filesystem and report parsing helpers. |
| Security | `docs/security.md` § Trust boundaries, Input validation and Untrusted Content & Prompt Injection | Defines artifact and host input trust boundaries. | None. | Preserve path rejection and existing external-input handling. |
| Testing | `docs/testing.md` § Tiers this project has, Which tier does a behaviour need?, Repository test patterns and Spawning bkit from tests | Supports in-process engine fixtures with real scratch Git state, workflow audits and built consumer verification. | None. | Extend existing tests and document the new completion coverage. |
| Observability | `docs/observability.md` § Bookkeeping effects and receipts and Log Format | Defines diagnostics and validation before writes. | None. | Use existing `problem`, `reask` and log output without a new signal. |
| Deployment | `docs/deployments.md` § Environments and Release path | Defines feature worktree builds and compiled payloads. | None. | Build and inspect the local artifact. No release or CI configuration change is required. |
| Data schema | `docs/data-schema.md` | Not applicable because the change adds no database or persisted status field. | None. | Keep current row and report header schemas. |
| UI design | `docs/design.md` | Not applicable because the change has no UI. | None. | No action required. |
| Setup and noise | `docs/setup.md` and `docs/noise.md` | Not applicable because setup and signal severity remain outside this change. | None. | No action required. |

## Documentation Warnings

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Reviewer completion validation and repair target | `.bkit/core/engine/commands/workflow/steps.ts` | Searched `PENDING`, `reask`, `bodyProblem`, `artifactProblem` and `verdict:end` in the workflow command sources and read their finish call chain. | `promptHeader`, `readHeader`, `placeholderLines`, `bodyProblem`, `artifactProblem` and the existing pre-write gate. | EXTEND | Route recoverable paired report problems through existing `reask` output and derive required sections from prompt output templates. |
| Report section boundaries | `.bkit/core/engine/commands/workflow/challenge.ts` | Located and read `reportSection` and `unfencedLines`, and inspected the output sections in the seven reviewer prompts. | Existing section and fence parsing. | EXTEND | Reuse its unfenced section interpretation through the existing `steps.ts` import. |
| Bounded interrupted-review continuation | `.bkit/core/workflows/bkit-plan.md`, `.bkit/core/workflows/bkit-design.md` and `.bkit/core/workflows/bkit-build.md` | Searched the reviewer dispatches, wait/finish boundaries, `Finish`, `Resume` and the source workflow catalogue's Orchestrator contract. | Existing same-agent reask, report paths, step resume and Failure Path. | EXTEND | Add the named turn-limit route and share its allowance with report repair. |
| Shared recovery wording | `.bkit/instructions.md` | Read the shared wording authoring rules and searched workflow Finish wording and its store. | Existing instruction store and sync tool. | EXTEND | Register any wording carried verbatim by several workflows in its current home. |
| Deterministic validation fixtures | `.bkit/core/engine/commands/workflow/steps.test.ts` | Read its `repo`, `write` and `run` fixtures, reask cases and multi-review aggregation test. | Existing real scratch Git repository and in-process command harness. | EXTEND | Exercise actual finish validation and status effects without a model or network. |
| Workflow and provider parity checks | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` and `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` | Read the step extraction helpers, Finish reask checks and rendered host/tracker fixture builder. | Existing workflow audits and renderer transforms. | EXTEND | Assert routing structure and the delivered instructions across providers. |

## Architecture & Component Changes

### Engine completion

- [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts` validates the scoped reviewers' full output-template sections before aggregating their verdicts. Missing or empty safe in-worktree report files and unfinished report content return the existing paired `reask` and exit 5 or 6 before effects. Keep path, file-kind and unrelated artifact errors on their existing refusal paths.
- [MODIFY] Existing report fixtures use complete output-template sections so their current assertions remain meaningful. Preserve ordinary completed review aggregation, critical counts, challenge parsing and declared header fields.

### Workflow continuation

- [MODIFY] The design review, plan review and build challenge fan-in require successful completion of the current reviewer dispatch. A turn-limit stop resumes only that same agent once with a report-only request to preserve findings, complete the same output from collected evidence, and disclose evidence gaps. Completed siblings remain untouched.
- [MODIFY] An exhausted continuation or an invalid report after that continuation enters the existing Failure Path. The normal `steps finish` call remains the single writer of the combined step and keeps the current attempt and verdict rules.
- [MODIFY] `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md` and `.bkit/core/.bkit/prompts.md` describe the full report validation and bounded continuation at their existing contract homes. Remove the claim that every reask repairs only the header.

## Removes

This change removes the need to improvise a continuation after a reviewer reaches its turn limit, the acceptance of structurally partial review reports, and the catalogue's header-only recovery assumption for those reports.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Complete and recover interrupted reviewer reports

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Validate complete reviewer reports and return precise repair targets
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

- [x] **TASK 2:** Route one interrupted reviewer continuation before recording completion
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

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 3 start -->

- [x] **TASK 3:** A successful report repair still sends the workflow through the Failure Path
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/instructions.md:3084` · **Round:** 1
  - **DONE WHEN:** The shared Finish clause explicitly enters Failure Path only when the allowed retry fails, and continues normally when it succeeds; propagate that condition through its five workflow carriers and generated mirrors. The diff replaces “If still non-zero” with “retry once, then Failure Path”, so an exit 5/6 followed by a successful repair now instructs the orchestrator to fail an already completed step. Debug and Ship also inherit this change and have no Interrupted review clause to qualify it. This contradicts `.bkit/core/.bkit/workflows.md` § Verdict Validation's conditional recovery contract; `docs/architecture.md` § Containers confirms these workflow instructions are executed by the agent host.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `continues after a successful finish repair in every phase` fails because the Finish clause in all five phase workflows routes from the retry to Failure Path without a condition on the retry result. Inspect that clause separately from Interrupted review and assert that only a failed retry triggers failure, including Debug and Ship.

<!-- bkit:task 3 end -->
<!-- bkit:group 2 end -->

## Verification Plan

- Run the planned regression cases red before implementation, then the affected command and workflow audit suites green. Keep ordinary completed `PASS`, `CONCERNS` and `FAIL` aggregation covered by complete fixtures.
- Run the workflow's required group, holistic and final gates. Before each new test, gate, build or install, check one-minute host load below 10 and use the assigned test slot.
- Build and exercise the built CLI in a fresh scratch consumer under this worktree's `tmp/`, inspecting report bytes and status rows before and after in-place repair.
- Run the instruction checks required by the touched sources, upgrade once to render installed copies, and check both text ceilings. Reduce wording within the touched contract and step text when needed to fit the existing totals.
- Finish with the local held workflow close and provide the actual commit, gate exit status, independent review findings, ledger rows and remaining owner decisions to the manager.
