# Brief: group 1 — Artifact roles and related context (tests)

Plan: Finish derived-artifact cleanup after placeholder scanning Implementation Plan

## Why and what

### Context & Goals

Make artifact roles explicit in `steps finish`, preserve normal callers and keep copied context within its existing trust boundary. Address all eight reported rows with static caller tracing and benign fixtures. The build ends held with `publish=false` for independent review and manager integration.

## Where it fits

- Group 1: Artifact roles and related context — this group
  - TASK 1: Make artifact roles explicit in step completion. — open
  - TASK 2: Fence the related-issue file at the engine write. — open
  - TASK 3: Give each phase its own fenced related context. — open
  - TASK 4: Classify local runner captures while preserving required test evidence. — open
  - TASK 5: Synchronize the contract documentation, distribution and resolved records. — done

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Make artifact roles explicit in step completion.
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

- [ ] **TASK 2:** Fence the related-issue file at the engine write.
  - **READ:** `docs/security.md`: Untrusted Content & Prompt Injection.
  - **READ:** `fenced` in `.bkit/core/engine/commands/workflow/context.ts`: existing complete wrapper.
  - **UPDATE:** `relatedVerb` in `.bkit/core/engine/commands/workflow/issues.ts`: reuse the shared fence around fetched related content.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/issues.test.ts`: ordinary title, body and human-comment fixture within the existing markers.
  - **DONE WHEN:** Row 5 has evidence. Ordinary fetched titles, bodies and human comments appear inside exactly one complete existing fence with its closer last. Ranking, own-issue exclusion, generated-comment filtering, output byte counts, empty-search diagnostics and fetch-error behavior remain covered.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/issues.test.ts` `writes ordinary related issue content inside the shared untrusted fence` fails on the output leaving ordinary fetched content outside the existing markers.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Give each phase its own fenced related context.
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

- [ ] **TASK 4:** Classify local runner captures while preserving required test evidence.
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

### Derived Test Matrix rows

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

## Deviations

# Finish derived-artifact cleanup after placeholder scanning

Run `/bkit-build #1056 publish=false` using `tmp/v63/briefs/build-rules.md` and [the issue](https://github.com/cbartens/bkit/issues/1056). The manager owns integration. Other chats own their worktrees. Check load before each test or gate and wait for a one-minute load below 10.

Keep this issue in this sidebar chat through landing. Checkpoint the commit, owner decisions, results and next action when context fills, compact or clear context in place, and resume here. Dispatch fresh independent reviewers as internal subagents and bring the results back to this chat.

Trace the current callers and parser statically. Follow how ordinary, optional and derived artifacts feed presence checks, links, placeholder scanning, report parsing and tracker output. Use benign fixture text and a recording stub to verify exactly which files are read for each role. Use the same approach to show the disposition of overlapping flags. Limit verification to defensive contracts. Do not create a forged verdict, a prompt-injection test payload or a live tracker submission. For related-issue rendering, verify the normal source text appears within the existing untrusted-content delimiters.

Check all eight rows against the current tree. Preserve normal caller behavior while making the artifact roles explicit. Report evidence for each row, and any remaining decision. A change to what workflow steps pass to each other needs a coordinated landing window. Hold the build for independent review.
