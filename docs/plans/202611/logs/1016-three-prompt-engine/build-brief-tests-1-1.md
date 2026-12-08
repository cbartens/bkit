# Brief: group 1 — Expose existing correction metadata and align workflow wording (tests)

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
  - TASK 2: Shorten the shared correction instruction and regenerate its carriers. — done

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

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| prints declared correction metadata in ordinary output without changing refusal controls | Unit | `.bkit/core/engine/commands/lib.test.ts` | 1 |
| exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals | Integration | `.bkit/core/engine/ledgers/journal.integration.test.ts` | 1 |

## Deviations

Take #1016 item 2 under the v6.3 manager. Start from local dev a6c4a37bbc3e896dec19509109ff3b105bc891c3. Read /Users/christian/Documents/GitHub/bkit/tmp/v63/briefs/codex-1016-item2.md and build-rules.md version 6, then follow bkit-build #1016 publish=false for only the remaining plain-output and bounded-correction workflow change. The previous items on this issue have landed. The coordinator confirmed no other build is executing and the shared index is clear. Keep the unrelated unstaged docs/decisions.jsonl edit intact. This is the issue chat for all phases. The owner authorizes you to message the sole manager, Manage v6.3 on local 01a21050-16f1-75a3-9852-e1ffa1a6699b, at checkpoints, questions, failures and final handoff. Hold your candidate locally for review and manager landing.
