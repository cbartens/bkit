# Plain refusal correction metadata Implementation Plan

> [!CAUTION]
> **Purpose:** Build the remaining ordinary-output and workflow-wording change from the assigned issue.
>
> **Rules:**
>
> - Follow this runbook and the repository's test-first, source-authoring and held-build rules.
> - Keep the candidate local for manager review and landing.

## Context & Goals

A correctable ledger refusal must expose its existing `correctable`, `scope` and effect information in ordinary CLI output. Preserve the JSON contract, exit codes and refusal controls. Shorten the shared bounded-correction instruction in all six workflows without changing eligibility, authority or retry limits.

The session prompt limits this plan to item 2. The issue history records the other items as landed. The build starts from `a6c4a37bbc3e896dec19509109ff3b105bc891c3` and ends with `publish=false`.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | `docs/architecture.md` § Package boundaries, Consumer Integration Model, File placement | CLI source, generated output, host mirrors and scratch placement are covered. | None. |
| Technology | `docs/technology.md` | Yes | `docs/technology.md` § Stack, Build & Output, Conventions | Node ESM, TypeScript, pnpm, Vitest and generated distribution are covered. | None. |
| Security | `docs/security.md` | Yes | `docs/security.md` § Trust boundaries, Authorization, Input validation, Shell Injection | Permission and validation boundaries remain relevant to a refusal's correction eligibility. | None. |
| Testing | `docs/testing.md` | Yes | `docs/testing.md` § Where tests live, Running locally, Which tier does a behaviour need?, Test first, Spawning bkit from tests | Unit formatter checks and real ledger integration checks have existing harnesses. | None. |
| Observability | `docs/observability.md` | Yes | `docs/observability.md` § Signals, Bookkeeping effects and receipts | Stdout results, stderr diagnostics and correction receipts are covered. | None. |
| Data schema | `docs/data-schema.md` | No — no persistent field or row contract changes | Existing ledger validation in `.bkit/core/engine/commands/workflow/ledgers.ts` | The change renders existing error data. | None. |
| Design | `docs/design.md` | No — the change has no graphical UI | CLI formatter in `.bkit/core/engine/commands/lib.ts` | Ordinary command output is the affected surface. | None. |
| Deployment | `docs/deployments.md` | No — this is a held local build with no release or CI configuration change | Session prompt | The manager owns landing. | None. |
| Authoring | `.bkit/authoring.md` | Yes | `.bkit/authoring.md` § All Agent-Read Files, Docs, Before You Save | Source-first instruction edits and concise wording are covered. | None. |

## Documentation Warnings

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Ordinary error metadata | `.bkit/core/engine/commands/lib.ts` | Searched `correctable`, `NoWriteRejection` and `structuredError` in engine sources. Read `runCommand`, error classes and the shared text renderer. Serena rejected the ignored worktree path, so narrow source reads supplied the trace. | `structuredError` already classifies declared errors, and `renderText` already serializes typed ordinary output. | EXTEND | Route declared error data through the existing output renderer. Node streams and JSON serialization already serve the CLI, so no dependency or second formatter is needed. |
| Refusal regression controls | `.bkit/core/engine/commands/lib.test.ts` | Read § bounded correction eligibility and its `fail` helper. | Existing injected command, stdout, stderr and exit-code harness. | EXTEND | Exercise ordinary and JSON modes with the same declarations and generic controls. |
| Real ledger correction output | `.bkit/core/engine/ledgers/journal.integration.test.ts` | Searched `correction`, `rejection` and `--json`. Read § bounded correction on real ledgers, its invalid-row fixture and command helper. | Existing temporary Git repositories, invocation issuance and real append validation. | EXTEND | Add ordinary-output coverage at the actual formatter and ledger boundary. |
| Shared bounded-correction wording | `.bkit/instructions.md` | Read § workflow-bounded-correction and the recovery protocol in all six workflow sources. Read `instructions.test.ts` § recovery precedence coverage. | One canonical clause with `carriers: workflow all`, sync tooling and host transforms. | EXTEND | Change the clause in its existing home and regenerate its carriers. |
| Wording and output documentation | `.bkit/core/.bkit/workflows.md` and `.bkit/core/.bkit/cli.md` | Read their bounded-correction sections and the project index-update rule. | Existing workflow recovery and CLI output contracts. | EXTEND | Describe ordinary correction metadata and retain their existing ownership of recovery mechanics. |
| Generated host copies and distribution | `.bkit/core/engine/render/hosts.ts`, `package.json`, `scripts/gate/bkit-text-ceiling.mjs` | Read host rendering, build and upgrade scripts, and ceiling check/lower behavior. | Existing install generators, TypeScript build and ceiling record. | EXTEND | Regenerate copies and lower the counted ceiling through their established commands. |

## Architecture & Component Changes

- Modify `runCommand` in `.bkit/core/engine/commands/lib.ts` to make existing declared correction metadata readable in ordinary output.
- Extend the existing formatter unit tests and real-ledger integration tests.
- Update the canonical bounded-correction clause, the six source workflows through sync, and the CLI and workflow catalogs.
- Build `dist/`, regenerate installed host copies, and lower `scripts/gate/bkit-text-ceiling.json` to the resulting staged source totals.

**Ledger rows:** None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing item | Action | Replacement |
| --- | --- | --- |
| JSON-only selection of correction error metadata in `runCommand` | MODIFY | Existing metadata is also rendered in ordinary text. |
| Longer bounded-correction clause in six workflow sources | REPLACE | One shorter canonical clause propagated by instruction sync. |

## Acceptance Scenario

An invocation-bound ledger append rejects a harmless invalid knowledge row in a fresh scratch project. Its ordinary stdout exposes `error.correctable = true`, the exact `error.scope` and `error.effects = none`. The diagnostic remains on stderr and the refusal still exits 8. JSON mode exposes the same existing error object. A generic refusal offers no correction metadata.

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| prints declared correction metadata in ordinary output without changing refusal controls | Unit | `.bkit/core/engine/commands/lib.test.ts` | 1 |
| exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals | Integration | `.bkit/core/engine/ledgers/journal.integration.test.ts` | 1 |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Expose existing correction metadata and align workflow wording

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Render declared correction metadata in ordinary refusal output.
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

- [x] **TASK 2:** Shorten the shared correction instruction and regenerate its carriers.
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

<!-- bkit:group 1 end -->

## Verification Plan

- Run the existing eligibility, real-ledger correction-budget and instruction-carrier suites through the repository's test-file runner.
- Before changing the canonical clause, inspect its inventory with `pnpm instructions:show` or the permitted `.bkit/instructions.md` read. Run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` to inspect the sync delta before `pnpm instructions:sync`.
- Build with `pnpm build` and render installed copies with `pnpm tsx .bkit/core/engine/cli.ts upgrade`. Verify every configured host carrier and the existing render checks.
- Have the orchestrator stage the changed source workflow files before `pnpm bkit:text:ceiling lower`, because it reads the index. Run `pnpm bkit:text:ceiling check` and retain both totals and ceilings. Commit the lowered record with this change.
- In a fresh scratch project under this worktree's `tmp/`, exercise the built `dist/cli.js` and the project's installed `bkit` entry point. Use the existing invocation issuance and harmless invalid-row fixture to obtain an actual ordinary ledger rejection. Inspect stdout, stderr, exit status and destination bytes. Repeat in JSON mode and exercise a generic ordinary refusal without a correction declaration. Record the exact executable paths and arguments.
- Record the final commit, build and gate results, skips, limitations and the exact shared-wording change for manager review.

## Out of Scope

The previously landed issue items, new correction-eligible handlers, a new retry mechanism, exit-code changes, public recovery flags, permission policy changes and tracker restructuring are outside the assigned item.

## Assumptions

- Existing error classes remain the source of correction eligibility. The formatter exposes that declaration without granting eligibility to other failures.
- Installed CLI means a package-bin invocation resolving to this candidate's built distribution. The run records its resolved path and uses a scratch project.
- The manager owns the local landing after outside review.

## Removes

The change removes the JSON-only visibility of declared correction metadata and replaces the longer duplicated workflow clause through its canonical inventory entry.
