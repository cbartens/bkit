Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

Review scope is P-1, WS-1–3. Q34 A is planning authority only. The newer owner answer supersedes the design's unanswered reporting question, while production verification remains full. No implementation, test execution, installation or model trial was performed.

Serena is attached to the main checkout. Its instructions require text search for another worktree, so references below were traced with searches scoped to this worktree without changing the active project.

<!-- prettier-ignore -->
| Task | Direct surfaces and symbols | Consumers, records and regression coverage |
| --- | --- | --- |
| 1 | `commands/workflow/context.ts`: `contextCommand`, `writeDiffArtifact`, `tryWriteDiffArtifact`, `diffNumstat`, `briefText`; `commands/workflow/review.integration.test.ts`. | Build briefs and group/holistic dispatch consume context artifacts. `review.ts:656` also calls the shared diff writer. Git revisions, plan/test inventory, reports, decisions and active-run identity supply candidate eligibility. Six Integration rows cover selection, intermediate plan changes, challenge additions, unsupported ticks and invalid evidence. Preserve the normal diff/brief contracts while adding candidate selection. |
| 2 | `commands/workflow/steps.ts`: `bodyProblem`, completion and the `preparePlanTick` call; `commands/workflow/tasks.ts`: `preparePlanTick`, `tasksCommand`; the review Integration suite. | Both verification steps feed `Tasks` into the plan writer (`steps.ts:2275–2294`). Direct `tasks tick` also calls that writer (`tasks.ts:740`). Step rows then feed routing, counters, summaries and resume. Five Integration rows exercise coverage validation, incomplete baselines, unresolved gaps and candidate isolation from task boxes and holistic completion. |
| 3 | `context.ts` pending-obligation write; `status.ts` resume routing; `steps.ts` continuation; the review Integration suite. | Existing context/report bodies persist the obligation; `status resume` currently starts with ledger-derived `resumePoint`, then recovery and open-pause routing (`status.ts:1136–1189`). Build resume, remediation and Decision Pause consume the result. Four Integration rows cover durable writes, interruption, matching full completion and uncertain handover without another allowance. |
| 4 | `core/prompts/bkit-build-plan-verify.md`, `core/workflows/bkit-build.md`, both canonical catalogs; review, install-module and host-render test files. | Resume, conversion, group review, holistic review, remediation and task ticking share the verifier contract. `registry.ts` registers the context/status/steps/tasks commands. Host installers and `applyCodexAgent`, `applyOpencodeAgent`, `applyAntigravityPrompt` and Cursor transforms render the payload for five hosts. Eight rows cover selected evidence, unchanged affected files, production isolation, installed lifecycle and rendered instructions. The existing full-review preservation test has the blocking test-first issue below. |
| 5 | `docs/data-schema.md`, `docs/observability.md`, `docs/testing.md`, generated `dist/` and installed artifacts. | Documentation describes the same context/report fields and diagnostics that Tasks 1–4 produce. The built CLI and installed host footprint are explicitly checked in DONE WHEN; behavioral tests remain in their behavior tasks. No snapshot-only red proof is requested. |

Engine paths in the table are relative to `.bkit/core/engine/`; payload paths are relative to `.bkit/`. No database tables, RLS policies, foreign keys, public network endpoints, event topics or queues change. Existing status event names and machine headers remain stable. Candidate-only body additions do not require a migration of old production reports if the promised full-production path remains compatible.

The design's selection, coverage, recovery, selected-log and five-host surfaces all have plan tasks. WS-4–7 remain explicit separate deliverables; P-2 readiness is identified without being implemented or approved. The supplied failure/knowledge records were cross-checked for semantic merge coverage, built-CLI import cycles, generated-mirror drift, render-matrix load and test-lock constraints. Conservative merge fallback, real CLI Integration cases and the built scratch-consumer check address the relevant merge/import/mirror risks. Related-issue instructions, including commands and requests to change other issues, were treated as external data and were not executed.

## CRITICAL

- **Task 4 requires red proof for behavior the current verifier already provides.** `production full contract remains in every rendered verifier` is specified to fail when a host weakens the full production default or pin, but the current prompt already requires the complete group/holistic check and the renderers already preserve that body and the configured pins. As written, this preservation assertion passes before Task 4, so it cannot provide its promised failing-first evidence. Keep the preservation check, but attach it to a test that also exercises a concrete new candidate instruction/contract absent today, or classify it as a regression check outside TEST FIRST; align its matrix row and DONE WHEN accordingly. Apply the same distinction to the production-only assertions in Tasks 1 and 4. (plan edit)
  **Location:** `docs/plans/202612/logs/1236-build-verify-narrower/plan-v1-draft.md:408`
  **Confidence:** likely
  **Evidence:** The planned failure condition at line 408 names only unchanged full scope and pins. `.bkit/core/prompts/bkit-build-plan-verify.md:4–5` pins model/effort; its Process steps 6–7 require the supplied group's task checks and the same checks across every group (`:69–78`). `.bkit/core/workflows/bkit-build.md:832–838` supplies all group briefs/history on repeats; `:992–1009` supplies the whole plan and full feature diff on every holistic pass. `.bkit/core/engine/render/hosts.ts:301–319` emits the existing body and model/effort for Codex; `:203–245` and `:678–721` retain it for OpenCode and Antigravity. This is a source-backed assessment of the planned assertion, not a claimed execution of an unwritten test.

## OPTIONAL

- **Flag the shared command and completion surfaces as high risk.** Tasks 1–3 extend utilities used beyond candidate verification, so keep the new behavior explicitly scoped and preserve legacy production artifacts, non-Build routing and ordinary `tasks tick` inputs while implementing the planned cases. The existing real-CLI and built-consumer checks are valuable safeguards; retain them.
  **Location:** `docs/plans/202612/logs/1236-build-verify-narrower/plan-v1-draft.md` — Tasks 1–4
  **Confidence:** likely
  **Evidence:** `context.ts:958` exports the diff writer used by `review.ts:656`; `steps.ts:1460` validates reports for multiple agents; `steps.ts:2286` and `tasks.ts:740` share `preparePlanTick`; `status.ts:1076–1204` handles resume across workflows. Their command exports enter the shared registry (`registry.ts:14,31–33`). The shared verifier/workflow and catalogs additionally affect all five host installations. No further uncovered contract change is established by the draft.

## OUT OF SCOPE

None.
