# Brief: group 2 — Align workflow contracts and published instructions

Plan: One Planned-Test Lock Implementation Plan

## Why and what

### Context & Goals

Keep the exit-11 lock as the engine's enforcement of planned-test immutability. A refused code or fix step hands the required test rewrite to the tests step through a takeover, including a test whose owner task is still open. Remove the planned-test `BLOCKED` escape, the new `CHANGED_TESTS` question and its held variable, and the workflow's pasted re-ask instructions.

The input is `logs/1002-build-one-planned/build-input-1.md`, supplemented by the dispatch brief and version 7 build rules. The owner decisions are `1002-planned-test-lock-no-escape` and `1002-takeover-also-covers-a-planned-test-whose-owner-task-is-open` in `docs/decisions.jsonl`. The verified implementation base is `c441e352b642e85f4c953729a58764994f29a0cf`. This is a held build with `publish=false`.

## Where it fits

- Group 1: Enforce the lock and allocate takeovers — done
  - TASK 1: Allocate takeover tests within the configured caps and reuse their later owner. — done
  - TASK 2: Refuse every planned-test code edit and hand its rewrite to the tests step. — done
  - TASK 3: Identify the recorded red in tests-step and code-step refusals. — done
  - TASK 4: Preserve continuation of persisted changed-test pauses. — done
- Group 2: Align workflow contracts and published instructions — this group
  - TASK 5: Use the lock and engine refusal text throughout the build workflow. — open

## The work

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Use the lock and engine refusal text throughout the build workflow.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: remove the CHANGED_TESTS question and held variable, pass the engine problem through each exit-11 re-ask, and preserve legacy resume handling.
  - **UPDATE:** `.bkit/instructions.md`: shorten the shared planned-test clauses to describe immutability and takeover without the escape or ticked-owner dependency.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: replace the keep-the-edit escape with the engine's lock and takeover flow.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: use the same planned-test handling for group and holistic fixes.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-verify.md`: retain test-loosened where no recorded baseline enforces the lock and remove the removed escape's review route.
  - **READ:** `.bkit/core/prompts/bkit-build-plan-tests.md`: preserve initial update review and restore handling wherever it still applies.
  - **UPDATE:** `.bkit/core/docs/templates/bkit-plan.md`: remove the BLOCKED exception from the Tests unchanged checklist.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: describe current refusal, summary and takeover behavior.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: describe the affected agents' current contracts.
  - **UPDATE:** `docs/testing.md`: describe recorded-test immutability, takeover and retained verify coverage.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: replace audits that require the removed escape and question with the new workflow contract, and fix all affected existing expectations.
  - **DEPENDS ON:** 4
  - **DONE WHEN:** Both matrix tests pass across the supported provider renderings, every contract-trace path is recorded, both text totals are below 77649 prompt words and 57160 workflow words, the ceiling check passes, generated mirrors and dist match sources, and the full required local gate passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build exit 11 re-asks pass the engine problem without the planned-test escape` fails on duplicated workflow re-asks authorizing a BLOCKED edit.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the build summary asks about unproven tests without creating a changed-test question` fails on Step 15 holding CHANGED_TESTS or dispatching the removed question.

<!-- bkit:task 5 end -->

### Earlier tasks this group depends on

- TASK 4 (group 1, done): Preserve continuation of persisted changed-test pauses. — `.bkit/core/engine/commands/workflow/open-decision.test.ts`, `.bkit/core/engine/commands/workflow/decisions.test.ts`

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | Search and existing evidence | Decision | File |
| --- | --- | --- | --- |
| Keep workflow, prompt and template contracts aligned | Text search located the build workflow, task and fix prompts, the verify finding, the plan template checklist and the workflow-shape tests. The shared clauses already own repeated wording. | EXTEND source instructions and existing audits, then regenerate provider copies. | `.bkit/core/workflows/bkit-build.md` |
