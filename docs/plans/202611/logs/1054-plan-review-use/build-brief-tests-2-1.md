# Brief: group 2 — Challenge round 1 findings (tests)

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

- Group 1: Complete and recover interrupted reviewer reports — done
  - TASK 1: Validate complete reviewer reports and return precise repair targets — done
  - TASK 2: Route one interrupted reviewer continuation before recording completion — done
- Group 2: Challenge round 1 findings — this group
  - TASK 3: A successful report repair still sends the workflow through the Failure Path — open

## The work

<!-- bkit:task 3 start -->
- [ ] **TASK 3:** A successful report repair still sends the workflow through the Failure Path
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/instructions.md:3084` · **Round:** 1
  - **DONE WHEN:** The shared Finish clause explicitly enters Failure Path only when the allowed retry fails, and continues normally when it succeeds; propagate that condition through its five workflow carriers and generated mirrors. The diff replaces “If still non-zero” with “retry once, then Failure Path”, so an exit 5/6 followed by a successful repair now instructs the orchestrator to fail an already completed step. Debug and Ship also inherit this change and have no Interrupted review clause to qualify it. This contradicts `.bkit/core/.bkit/workflows.md` § Verdict Validation's conditional recovery contract; `docs/architecture.md` § Containers confirms these workflow instructions are executed by the agent host.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `continues after a successful finish repair in every phase` fails because the Finish clause in all five phase workflows routes from the retry to Failure Path without a condition on the retry result. Inspect that clause separately from Interrupted review and assert that only a failed retry triggers failure, including Debug and Ship.
<!-- bkit:task 3 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Design, plan and build recovery instructions require successful current-dispatch completion before their reviewer finish and allow one continuation shared with validation repair. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| continues after a successful finish repair in every phase | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
