# Brief: group 1 — Expose existing correction metadata and align workflow wording

Plan: Plain refusal correction metadata Implementation Plan

## Why and what

### Context & Goals

A correctable ledger refusal must expose its existing `correctable`, `scope` and effect information in ordinary CLI output. Preserve the JSON contract, exit codes and refusal controls. Shorten the shared bounded-correction instruction in all six workflows without changing eligibility, authority or retry limits.

The session prompt limits this plan to item 2. The issue history records the other items as landed. The build starts from `a6c4a37bbc3e896dec19509109ff3b105bc891c3` and ends with `publish=false`.

### Out of Scope

The previously landed issue items, new correction-eligible handlers, a new retry mechanism, exit-code changes, public recovery flags, permission policy changes and tracker restructuring are outside the assigned item.

## Where it fits

- Group 1: Expose existing correction metadata and align workflow wording — this group
  - TASK 1: Render declared correction metadata in ordinary refusal output. — open
  - TASK 2: Shorten the shared correction instruction and regenerate its carriers. — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Render declared correction metadata in ordinary refusal output.
  - **READ:** `docs/architecture.md`: use the existing command layer and compiler-output placement.
  - **READ:** `docs/technology.md`: use the current TypeScript, text renderer and build toolchain.
  - **READ:** `docs/security.md`: preserve the existing permission and validation boundaries.
  - **READ:** `docs/testing.md`: use the formatter and real-ledger harnesses with tests first.
  - **READ:** `docs/observability.md`: preserve diagnostic placement and existing correction receipt semantics.
  - **READ:** `.bkit/core/engine/shared/text.ts`: reuse `renderText` and `parseText`.
  - **READ:** `.bkit/core/engine/commands/workflow/ledgers.ts`: trace declared no-write rejections, uncertain effects, exhausted budgets, operation identity and correction scope.
  - **UPDATE:** `runCommand` in `.bkit/core/engine/commands/lib.ts`: expose existing declared metadata in ordinary output through the shared renderer and keep JSON serialization, diagnostics and exit codes intact.
  - **UPDATE:** `.bkit/core/engine/commands/lib.test.ts`: cover ordinary correction fields and the JSON, generic, exhausted and uncertain refusal controls with the existing harness.
  - **UPDATE:** `.bkit/core/engine/ledgers/journal.integration.test.ts`: invoke real ledger validation in ordinary and JSON modes and check the empty destination ledger after rejection.
  - **DONE WHEN:** Ordinary declared no-write refusal output exposes typed `correctable`, `scope` and `effects` fields. The same request's JSON fields and exit 8 remain intact. Generic refusals gain no correction permission. Exhausted and uncertain outcomes retain their existing classification. The two planned tests pass, existing eligibility and correction-budget tests pass, and `pnpm build` refreshes `dist/`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `prints declared correction metadata in ordinary output without changing refusal controls` fails on an ordinary declared refusal omitting the correction eligibility and scope that its JSON form already exposes.
    - `.bkit/core/engine/ledgers/journal.integration.test.ts` `exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals` fails on a real invalid ledger append omitting its correction scope in ordinary output while returning its existing refusal code.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Shorten the shared correction instruction and regenerate its carriers.
  - **READ:** `.bkit/authoring.md`: apply the required workflow-authoring sections and Before You Save review.
  - **READ:** `.bkit/core/engine/tools/instructions.test.ts`: retain recovery precedence coverage across hosts and tracker adapters.
  - **READ:** `scripts/gate/bkit-text-ceiling.mjs`: `lower` counts the staged workflow and prompt files inside Git.
  - **UPDATE:** `.bkit/instructions.md`: shorten § workflow-bounded-correction and describe the ordinary error fields without requiring JSON mode.
  - **UPDATE:** `.bkit/core/workflows/bkit-auto.md`: propagate the canonical clause through instruction sync.
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: propagate the canonical clause through instruction sync.
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: propagate the canonical clause through instruction sync.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: propagate the canonical clause through instruction sync.
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: propagate the canonical clause through instruction sync.
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: propagate the canonical clause through instruction sync.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update the recovery catalog in the same change.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: document ordinary and JSON correction metadata in its existing bounded-correction contract.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: lower the record after the orchestrator stages the changed source workflow files.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** The shorter clause reaches all six workflow sources and every installed host carrier. It still requires declared no-write eligibility checked by the engine fill, limits corrections to the named error, requires a fresh operation and the rejected operation reference, allows at most two corrected retries per scope, preserves free replay, resumes only after verified success, reconciles uncertain effects first, and obeys stricter command routes and authority limits. The sync dry-run is clean after writing, instruction and render checks pass, upgrade regenerates installed copies, the lowered ceiling check passes, and the installed CLI scratch exercise below is recorded.
  - **TEST FIRST:** n/a — documentation, generated mirrors and a generated word-ceiling record use existing instruction and render checks.

<!-- bkit:task 2 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Ordinary error metadata | `.bkit/core/engine/commands/lib.ts` | Searched `correctable`, `NoWriteRejection` and `structuredError` in engine sources. Read `runCommand`, error classes and the shared text renderer. Serena rejected the ignored worktree path, so narrow source reads supplied the trace. | `structuredError` already classifies declared errors, and `renderText` already serializes typed ordinary output. | EXTEND | Route declared error data through the existing output renderer. Node streams and JSON serialization already serve the CLI, so no dependency or second formatter is needed. |
| Refusal regression controls | `.bkit/core/engine/commands/lib.test.ts` | Read § bounded correction eligibility and its `fail` helper. | Existing injected command, stdout, stderr and exit-code harness. | EXTEND | Exercise ordinary and JSON modes with the same declarations and generic controls. |
| Real ledger correction output | `.bkit/core/engine/ledgers/journal.integration.test.ts` | Searched `correction`, `rejection` and `--json`. Read § bounded correction on real ledgers, its invalid-row fixture and command helper. | Existing temporary Git repositories, invocation issuance and real append validation. | EXTEND | Add ordinary-output coverage at the actual formatter and ledger boundary. |
| Shared bounded-correction wording | `.bkit/instructions.md` | Read § workflow-bounded-correction and the recovery protocol in all six workflow sources. Read `instructions.test.ts` § recovery precedence coverage. | One canonical clause with `carriers: workflow all`, sync tooling and host transforms. | EXTEND | Change the clause in its existing home and regenerate its carriers. |
| Wording and output documentation | `.bkit/core/.bkit/workflows.md` and `.bkit/core/.bkit/cli.md` | Read their bounded-correction sections and the project index-update rule. | Existing workflow recovery and CLI output contracts. | EXTEND | Describe ordinary correction metadata and retain their existing ownership of recovery mechanics. |

## Deviations

Take #1016 item 2 under the v6.3 manager. Start from local dev a6c4a37bbc3e896dec19509109ff3b105bc891c3. Read /Users/christian/Documents/GitHub/bkit/tmp/v63/briefs/codex-1016-item2.md and build-rules.md version 6, then follow bkit-build #1016 publish=false for only the remaining plain-output and bounded-correction workflow change. The previous items on this issue have landed. The coordinator confirmed no other build is executing and the shared index is clear. Keep the unrelated unstaged docs/decisions.jsonl edit intact. This is the issue chat for all phases. The owner authorizes you to message the sole manager, Manage v6.3 on local 01a21050-16f1-75a3-9852-e1ffa1a6699b, at checkpoints, questions, failures and final handoff. Hold your candidate locally for review and manager landing.
