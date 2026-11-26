# Finish derived-artifact cleanup after placeholder scanning Implementation Plan

## Context & Goals

Make artifact roles explicit in `steps finish`, preserve normal callers and keep copied context within its existing trust boundary. Address all eight reported rows with static caller tracing and benign fixtures. The build ends held with `publish=false` for independent review and manager integration.

## Scope & Evidence

Before changing code, trace every `finish` artifact consumer and the relevant workflow producers through initial runs, resume, plan conversion, group execution and remediation. Record the disposition of each reported row in the build evidence. Use ordinary inert text and recording stubs to observe reader paths, comment construction and recorded links. Test tracker output locally through a recording stub.

<!-- prettier-ignore -->
| Reported row | Current evidence | Work |
| --- | --- | --- |
| 1 | `finish` adds derived paths to the same list used by agent position checks and `readHeader`. | Task 1 excludes derived paths from authored report reads. |
| 2 | That list also feeds challenge findings, decision continuation, blocked-line reads, commit descriptions and comment bodies. | Task 1 audits every consumer and keeps the complete list for recording and links. |
| 3 | `gateChecks` skips placeholder scanning when a path occurs in `derivedArtifacts`. | Task 1 rejects overlapping authored and derived roles after expansion and filesystem normalization. |
| 4 | `laterAttempts` already receives all three flag lists. | Task 1 adds preservation coverage with an inert higher-numbered derived file. |
| 5 | `relatedVerb` writes fetched bodies and human comments directly. | Task 2 reuses the existing context fence. Task 3 covers fallback writers and reader context. |
| 6 | Build group, holistic and final test steps and Debug Step 3 pass local runner captures as ordinary artifacts. Debug CI also uses an engine-authored identity receipt. | Task 4 classifies local capture independently and preserves required evidence and CI identity checks. |
| 7 | Design and Plan share `related-issues.md`, including an append-based fallback. | Task 3 gives Plan its own file and makes fallback replace its complete output. |
| 8 | The failure ledger winner remains TRIAGED and names an old source line. | Task 5 appends the verified resolution and current symbol references. |

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | Package boundaries, Tracker reporting boundary and File placement | Covered | None. Extend the command and workflow sources in their existing homes. |
| Technology | `docs/technology.md` | Yes | Stack, Build & Output and Conventions | Covered | None. Use Node filesystem APIs, TypeScript and existing Vitest fixtures. |
| Security | `docs/security.md` | Yes | Untrusted Content & Prompt Injection | Covered | None. Reuse the complete context fence and identify fenced inputs on reader Context lines. |
| Testing | `docs/testing.md` | Yes | Where tests live, Test data, Running locally, Debug CI evidence verification and Spawning bkit from tests | Covered | None. Use offline fixtures and real temporary consumer filesystems for workflow integration. |
| Data schema | `docs/data-schema.md` | Yes, persisted artifact lists and ledger resolution | Checkout records | Covered | None. Preserve existing status event shapes and append ledger revisions. |
| Observability | `docs/observability.md` | Yes, evidence recording | Bookkeeping effects and receipts, Log Format | Covered | None. Preserve existing rows and diagnostics. |
| Deployments | `docs/deployments.md` | Yes, CI evidence and generated distribution | Dist commit policy | Covered | None. Retain committed compiled output and current CI evidence checks. |
| Design | `docs/design.md` | No, no UI changes | Not applicable | Not applicable | None. |
| Noise | `docs/noise.md` | No, no signal downgrade | Not applicable | Not applicable | None. |
| Setup | `docs/setup.md` | No, no setup changes | Not applicable | Not applicable | None. |

## Documentation Warnings

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Artifact role handling | `.bkit/core/engine/commands/workflow/steps.ts` | Read `finish`, `GateOptions`, `gateChecks`, every `artifacts` use in `finish`, and the matching section of `steps.test.ts`. Search `derived-artifact` across workflow sources. | Existing artifact collection, presence checks, report readers and `laterAttempts`. | EXTEND | Keep one finish path with explicit role-specific collections. Node path and filesystem APIs supply path identity. |
| Related-issue fencing | `.bkit/core/engine/commands/workflow/issues.ts` | Read `relatedVerb` and related tests. Search `BEGIN UNTRUSTED` in engine TypeScript and read `context.ts` constants and `fenced`. | `fenced` in `commands/workflow/context.ts`. | EXTEND | Reuse the existing wrapper at the related-file write. No new wrapper or dependency. |
| Phase-owned related context | `.bkit/core/workflows/bkit-plan.md` | Search `related-issues.md` across workflows, prompts and templates. Read Plan Steps 4 and 5 and Design Steps 4 and 5. | Existing phase log paths and tracker fallback instructions. | EXTEND | Change the Plan artifact name consistently and replace fallback output per fetch. |
| Local test evidence | `.bkit/core/engine/commands/workflow/steps.ts` | Read Debug Step 3, test-run event fields in `tests.ts`, CI identity checks in `finish` and the Debug CI integration fixture. | Existing test-run event, clamp evidence and selected-CI identity checks. | EXTEND | Reuse test-run evidence for required presence while classifying local capture as derived. |
| Workflow coverage | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | Read command extraction and existing related-artifact checks. Read `untrusted-fence.test.ts` and `debug-ci-evidence.integration.test.ts`. | Existing workflow shape and offline consumer fixtures. | EXTEND | Add focused checks to existing suites. |
| Ledger resolution | `docs/failures.jsonl` | Read the reported key and `.bkit/core/.bkit/jsonl.md` Write Idiom and Updating a Row. Search the three related deferral keys. | Existing append-only ledger writer and same-key revisions. | EXTEND | Close verified findings with current evidence and preserve row history. |

## Architecture & Component Changes

`finish` keeps authored reports distinct from derived context and uses their union for evidence links and status recording. Derived context retains the existing optional-file behavior. Required local test evidence is checked against the existing test-run record independently of that optional behavior. The engine-authored CI receipt retains its dedicated identity validation.

Plan uses `plan-related-issues.md`. Design retains its current related-file name. Both fallback paths replace their own output with one complete fenced payload. The existing `fenced` helper owns the wrapper used by the engine.

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Reject an agent request supplied only derived context before report reads. | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 1 |
| Observe authored readers receiving only authored paths while derived paths remain recorded and linked. | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 1 |
| Keep derived text out of comment bodies and commit descriptions. | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 1 |
| Reject role overlap after attempt expansion. | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 1 |
| Reject filesystem aliases across authored and derived roles. | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 1 |
| Wrap ordinary related-issue title, body and human comment text once in the existing fence. | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | TASK 2 |
| Give Design and Plan independent related-file paths for every tracker rendering. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | TASK 3 |
| Replace the phase fallback file with one complete fenced result. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | TASK 3 |
| Announce related external evidence on each consuming agent Context line. | Unit | `.bkit/core/engine/audits/workflows/untrusted-fence.test.ts` | TASK 3 |
| Finish local runner evidence containing an ordinary pending-status line. | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 4 |
| Preserve required test-evidence presence after classifying local capture as derived. | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | TASK 4 |
| Execute the shipped Debug local and selected-CI flow against an offline consumer. | Integration | `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` | TASK 4 |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Artifact roles and related context

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Make artifact roles explicit in step completion.
  - **READ:** `docs/architecture.md`: package boundaries and tracker reporting boundary.
  - **READ:** `docs/technology.md`: Node, TypeScript and committed build output.
  - **READ:** `docs/testing.md`: isolated fixtures and meaningful assertions.
  - **READ:** `docs/data-schema.md`: status artifact lists.
  - **READ:** `.bkit/core/.bkit/workflows.md`: later-attempt and artifact contracts.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: maintain authored and derived collections in finish and its gate options, preserve complete recording and links, and reject cross-role file overlap before content reads or writes.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: recording-stub coverage of report readers and local comment construction with inert context text.
  - **DONE WHEN:** Rows 1 to 4 have evidence. Agent headers, challenge findings, blocked lines, continuation checks, comment bodies and commit descriptions read authored artifacts only. Presence checks, status recording, links and later-attempt checks cover every applicable artifact. Overlap checks cover attempt expansion and filesystem aliases. Missing derived context retains its current skip behavior and ordinary required artifacts retain their current presence checks. A preservation test with a higher-numbered inert derived artifact returns exit 12 and writes nothing. Existing ordinary and optional placeholder tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `rejects an agent request supplied only derived context before report reads` fails on the recording stub observing a derived file passed to the report reader.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `keeps derived paths out of authored readers while recording and linking them` fails on the reader trace including a derived context path.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `keeps derived text out of comment bodies and commit descriptions` fails on ordinary context text being selected as authored comment or commit content.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `rejects overlapping artifact roles after attempt expansion` fails on the command accepting inert text under both roles after expansion.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `rejects filesystem aliases across authored and derived roles` fails on alternate paths to the same inert file being accepted under both roles.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Fence the related-issue file at the engine write.
  - **READ:** `docs/security.md`: Untrusted Content & Prompt Injection.
  - **READ:** `fenced` in `.bkit/core/engine/commands/workflow/context.ts`: existing complete wrapper.
  - **UPDATE:** `relatedVerb` in `.bkit/core/engine/commands/workflow/issues.ts`: reuse the shared fence around fetched related content.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/issues.test.ts`: ordinary title, body and human-comment fixture within the existing markers.
  - **DONE WHEN:** Row 5 has evidence. Ordinary fetched titles, bodies and human comments appear inside exactly one complete existing fence with its closer last. Ranking, own-issue exclusion, generated-comment filtering, output byte counts, empty-search diagnostics and fetch-error behavior remain covered.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/issues.test.ts` `writes ordinary related issue content inside the shared untrusted fence` fails on the output leaving ordinary fetched content outside the existing markers.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Give each phase its own fenced related context.
  - **READ:** `docs/security.md`: fencing at the write and naming fenced input on spawn.
  - **READ:** `.bkit/core/.bkit/workflows.md`: tracker rendering and workflow conventions.
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: Step 4 writes and links `plan-related-issues.md`, and every Step 5 reviewer reads that path.
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: Step 4 fallback replaces its complete related file and Step 5 identifies its fenced input.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: phase paths, replacement behavior and all tracker renderings.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/untrusted-fence.test.ts`: related-file reader coverage and the existing shared fence contract.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** Rows 5 and 7 have evidence for GitHub, Linear, Jira and tracker-none rendering. Design and Plan outputs have distinct paths. Search-unavailable output, engine fetch, MCP fallback, step links and every consuming Read line agree on each phase path. Fallback replaces the complete phase file with one shared-format fence around fetched records, including a rerun after an earlier fetch. Every agent reading it has the required Untrusted context. Coordinate the Plan Step 5 changes with the manager before landing.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `uses phase-owned related issue paths for every tracker` fails on Design and Plan selecting the same output file.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `replaces each phase fallback with one complete fenced result` fails on fallback instructions appending fetched records to an earlier phase file.
    - `.bkit/core/engine/audits/workflows/untrusted-fence.test.ts` `announces related external evidence to every consuming agent` fails on the consuming Context lines omitting their fenced related input.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Classify local runner captures while preserving required test evidence.
  - **READ:** `docs/testing.md`: Debug CI evidence verification and offline consumer boundaries.
  - **READ:** `docs/observability.md`: evidence records and diagnostics.
  - **READ:** `docs/deployments.md`: generated distribution policy.
  - **READ:** `.bkit/core/engine/commands/workflow/tests.ts`: test-run artifact and source fields.
  - **UPDATE:** `finish` in `.bkit/core/engine/commands/workflow/steps.ts`: use the existing test-run evidence contract to preserve required local evidence and the dedicated selected-CI identity validation.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: group, holistic and final test completion calls classify each local runner capture as derived.
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: Step 3 distinguishes local runner capture from the engine-authored selected-CI receipt.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: normal local evidence and missing-evidence coverage.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts`: real shipped commands and inert offline local or CI evidence.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** Row 6 has a complete inventory of finish callers that carry copied output. Each local runner capture uses its derived role and remains required for its test-run completion. Missing, empty or mismatched required evidence is refused. The engine-authored CI receipt keeps its active selection and identity checks, and the ordinary selected-CI flow completes. Normal Build and Debug local evidence can contain ordinary pending-status text. The inventory includes Build group, holistic and final test logs, Debug Step 3, every phase setup input, Design grill's updated input, Plan ledger scans, authored reports and engine receipts, with each chosen role justified. Task inputs and ledger scans that carry copied source text receive their appropriate role while their required presence and wrapper behavior are preserved.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `finishes local runner evidence containing ordinary pending status text` fails on the authored placeholder scan refusing a normal local runner capture.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `requires the recorded local test artifact when capture is derived` fails on a completion accepting absent engine-recorded required evidence after derived filtering.
    - `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` `completes shipped local and selected CI evidence flows with classified captures` fails on the shipped local command applying authored scanning to its ordinary runner capture.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Synchronize the contract documentation, distribution and resolved records.
  - **READ:** `.bkit/core/.bkit/jsonl.md`: Write Idiom and same-key row updates.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: artifact-role semantics and affected workflow catalog descriptions.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate command reference from any changed command specifications.
  - **UPDATE:** `docs/failures.jsonl`: append the verified same-key CLOSED revision for `steps-placeholder-gate-false-positive-on-derived-issue-dump`, with current symbol references.
  - **UPDATE:** `docs/deferrals.jsonl`: append closure revisions for the three matching derived-artifact findings through an authorized ledger writer once their completion evidence exists.
  - **DEPENDS ON:** 1, 2, 3, 4
  - **DONE WHEN:** Row 8 and all three prior deferrals have current resolution evidence. Source contracts, generated CLI documentation, host mirrors and committed `dist/` agree. Text ceiling check passes and any decrease is recorded with `lower`. The built CLI completes a defensive scratch-consumer dogfood run and its filesystem evidence is inspected. Report the precise owned functions and workflow steps for coordinated landing.
  - **TEST FIRST:** n/a — documentation, append-only resolution records and generated distribution use the completed behavior tests and existing generation checks.

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

## Verification Plan

Run the named unit and integration files through the repository runner, then the build workflow's required gates. Before each new test, gate or heavy command, check that the one-minute load is below 10. Use the build's single test slot serially.

Add preservation coverage for derived later-attempt detection, absent optional context, empty present files, required authored files, ordinary and optional placeholder scanning, links, status artifact order and CI identity. Existing behavior preservation tests may begin green. The TEST FIRST entries above identify the behavior changes that need a recorded red.

Build the engine, regenerate mirrors once, check generated output and inspect a fresh inert scratch consumer using the built CLI. Re-run affected tracker and host rendering checks. Keep workflow text within its ceiling and lower the recorded ceiling when required. Finish the held build with fresh independent reviewers and retain this chat through manager landing.

## Removes

Remove the shared authored-and-derived content-reader list and the cross-phase append target for Plan related issues. Reuse the existing context fence and test-run evidence contract.
