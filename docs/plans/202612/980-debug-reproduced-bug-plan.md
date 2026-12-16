<!-- bkit:anchor
baseSha: 525787f01a66df5a400b5929a0850e3175eff1bc
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.2.0
-->

Verdict: PASS

<!-- verdict:end -->

# Debug reproduction proof and truthful verdicts Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.
> **Rules:** Follow the approved scope and leave human-confirmation boxes unchecked.

## Context & Goals

Make debug outcomes follow evidence: a green suite without a fix does not establish a fix, and a worker's reproduction claim does not establish a failing regression test. Deliver the verdict corrections first, then require engine-owned proof before ordinary reproduction is accepted. Coordinate shared proof execution with the already-fixed proof plan and preserve the test-routing and summary-precedence contracts of the related verdict plans.

**Related Issues:**

- #980 — Debug: a reproduced bug that tests do not catch ends as PASS (open) — https://github.com/cbartens/bkit/issues/980
- #1012 — Project goals audit (open) — https://github.com/cbartens/bkit/issues/1012
- #1025 — Build and debug: a fix cannot go green by weakening a test (open) — https://github.com/cbartens/bkit/issues/1025
- #1013 — Tests in workflows: engine reads the verdict and routes the round (open) — https://github.com/cbartens/bkit/issues/1013
- #1082 — Area: Workflow reviews, gates and checks (open) — https://github.com/cbartens/bkit/issues/1082
- #964 — Tech debt review (open) — https://github.com/cbartens/bkit/issues/964
- #927 — Build and debug: prove a passing planned test red on older code (open) — https://github.com/cbartens/bkit/issues/927
- #750 — Area: Workflows, delegation and decisions (open) — https://github.com/cbartens/bkit/issues/750
- #1080 — How to organise work in the tracker (open) — https://github.com/cbartens/bkit/issues/1080

## 👤 ⚠️ Acceptance Scenario

### Narrative

When `/bkit-debug [repro]` reproduces a bug (`Reproduced: YES`) and commits a reproducing test, and the very next Step 3 test run passes with no fix step having run, `/bkit-debug` currently routes `REPRODUCE_ATTEMPT` exit 1 to Step 10 (`--exceeded=step-10`) and closes with a `PASS` summary — telling the user the bug was fixed when the test failed to catch it (or the bug is intermittent) and nothing was fixed. In addition, when `/bkit-debug [repro]` reports `Reproduced: NO` on the local path, the summary prints only `- Reproduced: NO` without stating that nothing was reproduced and nothing was fixed; and when `/bkit-debug` runs without `[repro]` on a green test suite (no fix step, no reproduce step, and no selected CI run), `buildSummary` emits `PASS` recommending `/bkit-ship` even though `.bkit/core/.bkit/workflows.md` and decision `682-summaries-written-by-bkit` specify `CONCERNS`.

### Success Criteria

1. Before accepting an ordinary `Reproduced: YES`, the engine runs the named regression test against the pre-fix code with the test present. The result must show the named test failed on the assertion for the reported behavior. A passing or missing test, a load error, or a failure in a different test leaves the claim unproven. Cover both confirmed and unproven results through the debug workflow.
2. `bkit-debug.md` Step 3 sub-step 3 routes `REPRODUCE_ATTEMPT` exit 1 (`--exceeded=failure-path`) to **Failure Path** with `--max-exceeded` (triggering `handoverNeeded: true` and `debug-handover.md`) instead of Step 10, with no owner question in live or headless runs.
3. `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts` returns `FAIL` (with handover next step) when `workflow === "debug"`, `debug-failure-reproduce` reported `Reproduced: YES`, `debug-run-tests` ended `PASS`, and no fix step ran.
4. `buildSummary` returns `CONCERNS` with reason stating nothing was reproduced and nothing was fixed (and next step `/bkit-debug {ref} [repro]`) both when `Reproduced: NO` and when no fix step, no reproduce step, and no selected CI run exist.
5. Debug runs where a fix step ran and tests pass still end `PASS` recommending `/bkit-ship {ref}`, and runs with a selected CI run are not misclassified as no-fix/no-repro/no-CI.

The input's additional generated-output alignment requirement is implemented in Tasks 4 and 8 and checked in Verification Plan.

### Process Sketch

- **WHEN** the reproduction worker names a regression test **→ THEN** the engine executes it on the pre-fix revision with the candidate test present and checks the named assertion.
- **WHEN** that named assertion fails for the reported behavior **→ THEN** ordinary reproduction is accepted and the test run can proceed to a fix.
- **WHEN** the test passes, is missing, fails to load, or another test fails **→ THEN** reproduction remains unproven and the local result states nothing was reproduced and nothing was fixed.
- **WHEN** an accepted ordinary reproduction is followed by green tests without a fix **→ THEN** the run fails and writes a handover without asking the owner.
- **WHEN** a fix runs and the subsequent suite passes **→ THEN** the run retains its successful shipping recommendation.
- **WHEN** a local run has neither reproduction nor a fix nor selected CI evidence **→ THEN** the run reports concerns and recommends reproduction.

### Concrete Example

**Setup:** An operator runs `/bkit-debug [repro]` for a reported bug against a local green suite. The reproduction worker leaves a candidate regression test and names its expected failing assertion.

**Steps:**

1. The worker reports `Reproduced: YES` → the engine checks the named regression test at the engine-captured pre-fix revision with that test present.
2. The named assertion fails for the reported behavior → the engine records proof and permits the reproduction step to finish.
3. Step 3 passes without a remediation or soak step → the run takes Failure Path with `--max-exceeded` and writes `debug-handover.md`.

**Outcome:** The operator sees `FAIL` with a handover instead of a claim that the bug was fixed. If Step 1 cannot prove the named assertion, ordinary reproduction is not accepted.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `[repro]` reports `Reproduced: YES`, tests then `PASS`, no fix step ran (interactive or headless) | Step 3 exits 1 with `failure-path` and enters **Failure Path** with `--max-exceeded` so `@bkit-debug-abort-handover` writes `debug-handover.md`; no owner question; `buildSummary` also returns `FAIL` with handover next step. |
| `[repro]` reports `Reproduced: YES`, `debug-run-tests` fails, fix step runs, re-run passes | `FIX_ATTEMPT` exit 1 prints `step-9` first; run proceeds to Step 9 → Step 10 → Step 11 and closes `PASS` recommending `/bkit-ship {ref}`. |
| `[repro]` reports `Reproduced: NO` on local path (interactive or headless) | Step 5 routes to Step 10; `buildSummary` returns `CONCERNS` with reason `"Reproduced: NO — nothing was reproduced and nothing was fixed"`, next step `/bkit-debug {ref} [repro]`, no `Or:` line; Step 11 displays it verbatim without asking the owner. |
| `[repro]` reports `Reproduced: NO` with a selected CI run | Step 5 sub-step 3 still takes **Failure Path** immediately (unchanged). |
| No `[repro]`, local tests pass on attempt 1, no fix row, no reproduce row, no selected CI run | Step 3 routes to Step 10; `buildSummary` returns `CONCERNS` stating nothing was reproduced and nothing was fixed, with next step `/bkit-debug {ref} [repro]` and no `Or:` line. |
| No fix row and no reproduce row, but an unrelated step failed (e.g., `debug-failure-diagnose` FAIL) | `verdict` remains `FAIL` and `nextStep` stays `NEXT_STEP.debug.FAIL.line` (handover) — the `[repro]` next-step override applies only when `verdict === "CONCERNS"`. |
| Debug run with a `debug-failure-reproduce` row carrying `reproduced: "YES"` or `"NO"` on the status row when the artifact file is unread | `buildSummary` checks both `row.reproduced` and `reproText` (`^Reproduced:\s*(YES\|NO)\b`), handling both sources consistently. |
| Debug run with selected CI evidence (`workflow-meta.ciSelection != null` or `debug-run-tests` row with `source: "ci"` / `scope: "ci:*"`) | Not treated as the no-fix/no-repro/no-CI local-green case. |
| The named test passes, is absent, fails to load, or only a different test fails | The engine records unproven evidence, accepts no ordinary `YES`, and follows the existing local `NO` concern or selected-CI `NO` failure route. |
| A named test fails on an assertion unrelated to the reported behavior | The expected assertion signal does not match, so reproduction remains unproven. |
| Evidence belongs to another run, attempt, artifact contents, test contents or revision; the check was interrupted | Step completion refuses to accept `YES` until matching engine-owned proof exists. |
| The project cannot execute the named test through its declared runner, or its pre-fix revision is unavailable | Record the exact unavailable boundary as unproven; never substitute a whole-suite exit code or accept the worker's claim. |
| The pre-fix revision or copied test path escapes the repository | Reject the input before execution and preserve the original checkout and unrelated files. |
| Several named cases include both the expected failing assertion and a passing or differently failing case | The aggregate claim remains unproven because every named case must prove its expected assertion. |
| A new NO / ALREADY_FIXED artifact or a resumed legacy artifact reaches completion after the assertion header is introduced | New non-YES artifacts use `Assertions: []`; legacy NO / proven ALREADY_FIXED may omit it. A legacy ordinary YES without records is rechecked as unproven NO; no historical log is rewritten. |

### Derived Test Matrix

`Type` follows `docs/testing.md` § Which tier does a behaviour need? Unit checks cover one module; Integration checks cross the real CLI, Git, runner and status-journal boundaries.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `buildSummary` returns `FAIL` with handover next step when debug `Reproduced: YES` is followed by passing tests in the same run and generation with no fix. A green round before accepted YES supplies no post-reproduction result if the run stops there | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 1 |
| `buildSummary` returns `CONCERNS` stating nothing was reproduced and nothing was fixed and recommending `/bkit-debug {ref} [repro]` when `Reproduced: NO` | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 1 |
| `buildSummary` returns `CONCERNS` recommending `/bkit-debug {ref} [repro]` when a debug run has no fix row, no reproduce row, and no selected CI run (and does not trip when selected CI is present) | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 1 |
| `buildSummary` keeps `PASS` recommending `/bkit-ship {ref}` when a debug fix step ran and tests pass | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 1 |
| `/bkit-debug` Step 3 routes `REPRODUCE_ATTEMPT` exit 1 (`--exceeded=failure-path`) to Failure Path with `--max-exceeded` instead of `step-10` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| Rendered `bkit-debug.none.txt` snapshot reflects Step 3 `--exceeded=failure-path` routing | Integration | `.bkit/core/engine/render/trackers.test.ts` | 2 |
| `.bkit/instructions.md` stays synced with `.bkit/core/workflows/bkit-debug.md` Step 3 routing, and the canonical workflow catalog describes the same Failure Path contract | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 3 |
| Active failures retain FAIL and handover; row and artifact reproduction evidence agree; remediation and soak retain PASS; selected CI evidence in each supported location avoids the local-green concern; proven ALREADY_FIXED retains its existing verdict | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 1 |
| The ordinary claim parser requires safe file, exact test identity and expected assertion signal, and rejects malformed or escaping inputs | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 5 |
| Ordinary reproduction is confirmed only by the named assertion on the engine-captured pre-fix revision; the runner must identify the executed assertion that failed. Passing, missing, load-only, wrong-test and wrong-assertion results remain unproven, as do same-case skips, timeouts and setup failures whose diagnostics quote the expected assertion | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 5 |
| Missing runner, unavailable revision and interrupted execution leave no accepted proof and clean up temporary checkouts without changing source or unrelated edits | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 5 |
| Completion accepts ordinary YES only with current engine proof matching run, attempt, artifact hash, test hash and tested revision; stale/replayed evidence cannot substitute | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 6 |
| Generic status writes cannot manufacture an engine-owned ordinary proof mark | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 5 |
| Ordinary proof and already-fixed proof remain distinct; resume reruns a missing proof; an unproven local claim reports NO concerns and selected-CI unproven claims follow Failure Path | Integration | `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` | 7 |
| Preparation captures the actual pre-worker snapshot once, preserves pre-existing edits, and refuses candidate implementation edits or attempts to replace the baseline | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 5 |
| Debug Step 5 runs proof before completion and sends confirmed and unproven results into the established Step 3 / local-NO / selected-CI routes, across interactive and headless rendering | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| The reproduction prompt names the exact assertion and test while workflow instructions and all provider renders carry the same proof-before-completion contract | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 7 |
| The prerequisite no-fixing-commit test checks ordinary YES through assertion proof while NO / unfinished stubs remain unchecked and already-fixed parent proof is preserved | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 5 |
| Several named tests remain collectively unproven when one proves its expected assertion and another passes or fails differently | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 5 |
| Reproduction header validation accepts explicit empty assertion records for NO / ALREADY_FIXED and permits their legacy missing header without weakening other declared fields | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 6 |
| New NO and proven ALREADY_FIXED artifacts complete through the real workflow with empty assertion records and their existing verdicts | Integration | `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` | 7 |
| A resumed legacy ordinary YES without assertion records is rechecked and becomes unproven NO; legacy NO and proven ALREADY_FIXED still complete without rewriting historical logs | Integration | `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` | 7 |
| Prepared / verified reproduction-check marks between real step timestamps preserve the full engine step duration and belong to its mark registry | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 6 |
| Prepared / verified reproduction-check marks preserve the full harvest step duration; both mark registries explicitly contain the event and remain equal | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 6 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like. _(Confirmed by owner on 2026-12-16)_

## 👤 ⚠️ Breaking Changes & Naming Review

<!-- prettier-ignore -->
| Name or behavior | Change |
| --- | --- |
| Debug final verdicts | Reproduced-green/no-fix becomes `FAIL` with handover; local `NO` and no-fix/no-repro/no-CI become explicit `CONCERNS`. Passing after a successful fix remains `PASS`, subject to existing unresolved failures. |
| `bkit tests prove --prepare` | New phase on the proof plan's existing command. Captures an engine-owned pre-fix snapshot before reproduction dispatch; the existing call without this flag verifies proof. No existing flag is removed. |
| `Assertions:` | Additional ordinary-`YES` artifact header holding a JSON array of `{file, name, expected}` records. The worker already reports failing assertions in prose; this gives the engine an exact case-level match. |
| `reproduction-check` | New engine-owned status mark, separate from `#927`'s `older-commit-check`; generic status writes cannot create it. |
| Ordinary `Reproduced: YES` completion | Requires current verified engine proof. A legacy or resumed unfinished claim is rechecked; an unavailable check produces unproven `NO`, not accepted reproduction. Projects without the declared runner receive this explicit limitation. |

New `NO` and `ALREADY_FIXED` artifacts emit `Assertions: []`. Reproduction-specific header validation permits a missing `Assertions:` on their legacy artifacts; all other declared fields retain their validation. A legacy ordinary `YES` lacking assertion metadata is rechecked and rewritten to unproven `NO` before completion. Finished history is not rewritten.

No application schema, global layout, existing export name or CLI verb is removed. The owner confirms the proof command, artifact and evidence contract here before implementation.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above. _(Confirmed by owner on 2026-12-16)_

## 👤 ⚠️ Open Questions & Assumptions

No scope questions remain: the owner approved the no-fix verdicts and ordinary engine proof, and kept default reproduction separate.

- **Assumption:** A project's declared named-file runner can produce the named test's assertion evidence → if it cannot, the claim remains unproven and the run reports the unavailable check; accepting `YES` would break the proof contract.
- **Assumption:** The already-fixed proof implementation supplies its shared detached-checkout execution before ordinary proof integrates with it → if unavailable, Group 2 waits for that shared capability rather than creating a second runner.
- **Assumption:** The test-routing plan may land before or after this change → if its router is present, its engine branch must carry the same reproduced-green failure outcome; restoring the deleted counters block would break the single-router contract.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above. _(Confirmed by owner on 2026-12-16)_

## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Approach | Decision and reason |
| --- | --- |
| Engine proof before ordinary reproduction completion, using the shared checkout runner | Recommended. Add a prepare phase to the existing proof command before worker dispatch, capturing the actual pre-fix snapshot, then verify the candidate on that snapshot after dispatch. This covers selected CI as well as local starts and avoids guessing a baseline from a worker's claim. |
| Trust the worker's output or the subsequent gate's nonzero exit | Rejected. Neither proves that the named assertion failed on the reported behavior before a fix. |
| Accept every failure of the named file | Rejected. Missing imports, another test's failure and unrelated assertions leave reproduction unproven. |
| Add a second runner or infer application-specific commands | Rejected. Extend the existing declared named-file/JUnit contract. A missing or incompatible runner yields explicit unproven evidence. |
| Change the default reproduction mode | Excluded by the owner's scope decision. |

Keep `#927`'s already-fixed proof branch and its older-commit receipt intact. This plan deliberately replaces only its ordinary-`YES` no-op. Preserve `#1013`'s authoritative `test-run` ingestion and its `next: failure`, `maxExceeded: true` routing if that implementation is present; otherwise the current counters branch implements the equivalent outcome.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Making `[repro]` the default whenever `/bkit-debug` holds an issue or failure description (Q2 part 2 of [#1012 — Project Goals audit: where bkit falls short, and what to change](https://github.com/cbartens/bkit/issues/1012); deferred to a separate issue per `980-include-no-fix-concerns-defer-default-repro`). | `Exempt` — the owner explicitly excluded the mode change; the current opt-in remains. | A separate owner-scoped cycle; deferral `980-default-reproduction-mode`. |
| How `@bkit-debug-failure-reproduce` decides whether it reproduced the bug. | `pulled in` — Success Criterion 1 requires engine verification before the claim counts. Tasks 5-7 introduce exact assertion metadata and verification, while preserving the worker's existing path selection and rewrite budget. This supersedes the older exclusion only for claim verification. | Tasks 5-7; the ordinary-proof portion of `927-debug-engine-runner-for-normal-reproductions` is now required plan work, not a new deferral. |
| Changing routing when a fix step (`debug-failure-remediate` or `debug-failure-soak`) ran and tests pass. | `Exempt` — Success Criterion 5 explicitly preserves successful-fix routing; tests protect it. | Existing routing / summary contract; deferral `980-change-successful-fix-routing`. |

## Suggested Scope Expansion

These candidates add no runbook work.

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Prevent green fixes obtained by weakening tests | Open `#1025`; `#1012` audit references | Test runner, completion and reproduction test files | Keep in its dedicated hardening cycle; proof of an original failure does not implement post-fix test immutability. |
| Engine-owned test verdict / debug routing | Open `#1013` and its reviewed plan | Step 3, `steps.ts`, `loops.ts` | Coordinate interfaces and preserve its implementation in either landing order; do not absorb its wider progress / loop work. |
| Prove tests for already-fixed code | Open `#927` and its canonical plan | `tests prove`, shared runner, completion and summary | Reuse execution and preserve the already-fixed branch; its Build proof work stays in that plan. |
| Discover and copy newly created sibling test helpers | Open deferral `927-auto-copy-sibling-test-helpers-to-parent-worktree` | Detached proof checkout | Keep deferred. Copy the named candidate files; missing helpers yield explicit unproven load evidence. |
| Mutate always-existing code to manufacture a red | Open deferral `927-mutation-testing-for-always-existed-code` | Proof classification | Keep deferred; run the actual captured pre-fix code. |
| Resolve diagnose failure from a later same-scope pass | `docs/plans/202611/1030-later-scope-passing-plan.md`; TRIAGED `903-diagnose-fail-resolved-by-later-passing-run` | Summary failure precedence | Preserve the current settled rules; this plan's no-fix concern never clears an unresolved failure. |
| Handover exit 9 / 11 reporting | Open failure `debug-failure-path-handover-exit-9-11-no-not-pushed-line` | Debug Failure Path | Keep separate; this plan triggers the existing handover route without redesigning publication error reporting. |
| Per-run debug attempt budgets | `docs/plans/202612/logs/980-debug-reproduced-bug/plan-related-issues.md` § #979 | `status.ts`, `steps.ts` and the debug workflow | Keep the budget-reset work in its own issue and preserve its active-run semantics if it lands first. |
| Enforce test-first reporting and prevent test weakening | `docs/plans/202612/logs/980-debug-reproduced-bug/plan-related-issues.md` § #1012, Q3-Q8; existing #1025 candidate | Test completion and summary verdicts | Keep separate from proof of the original reproduction; #1025 remains the test-weakening hardening candidate. |
| Ordinary proof across additional runner tiers | `docs/plans/202612/logs/980-debug-reproduced-bug/related-deferrals.md`, `927-debug-engine-runner-for-normal-reproductions` | End-to-end, shell and soak runner adapters | Keep additional adapters as a separate candidate. Ordinary assertion proof is already required here; unsupported runner capabilities remain explicitly unproven. |

Ledger queries read all matching fold winners with `nextCursor: null`; no additional in-scope audit finding is inferred from surrounding reports. The input names K5, Q2 part 1 and the ordinary-proof part of Q18 only.

## Security & Privacy

- [x] **User Input** — the proof handler validates the artifact's exact file/name/assertion schema, path containment, regular-file identity and prepared revision. Pass subprocess arguments through existing argv helpers. Reject absent, duplicated or ambiguous case identities.
- [x] **PII** — keep credentials, personal checkout prefixes, private consumer identifiers and raw provider payloads out of tracked evidence and public summaries. Retain bounded case-level failure detail and repo-relative paths; private execution files stay under existing private storage rules.

No new API route, database table, role-gated mutation, redirect, webhook, secret or environment variable applies. Existing engine-only proof ownership protects against honest stale-evidence mistakes; deliberate local forgery does not expand the threat model.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** `package.json` and `pnpm-lock.yaml` are accessible; this plan adds no package or lockfile change. Frozen-lockfile verification remains a build check.
- [x] **Dependency Versions:** `pnpm bkit:deps:outdated` exited `1` with available updates on 9 December: Vitest / coverage `5.1.0` → `5.1.2`, lint-staged `17.6.0` → `17.6.3`, oxlint-tsgolint `7.0.2006` → `7.0.2009`, Oxlint `1.92.0` → `1.96.0`, Prettier `3.9.10` → `3.10.1`, Node types `24.19.2` → `26.6.11`, cross-spawn `7.0.6` → `8.0.0`, Vite `6.4.5` → `8.4.0`. Installed Node `24.16.0`, pnpm `10.34.9`, TypeScript `7.0.2`, Vitest `5.1.0`, Git `2.56.0`, GitHub CLI `2.102.0` match the declared Node 24 / pnpm toolchain. No demonstrated blocking version mismatch; dependency upgrades add no scope.
- [x] **Existing-Solution Search (reuse over duplicate):** recorded in Reuse Inventory; the framework supplies subprocesses and Git, while bkit owns proof classification and workflow state.
- [x] **User Context:** the issue input, source files, tests and coordination plans are accessible. No credential, deployment or application access is needed.
- [x] **Project Context:** read the three issue decisions, the ordinary-proof deferral and relevant summary / artifact-header gotchas. Preserve current failure precedence and derive completion fields from engine evidence.
- [x] **Project Documents:** the four required topics and relevant data, logging, capabilities and deployment topics were assessed below.
- [ ] **Prerequisite Plans:** Group 1 can build independently. Before Task 5 starts, `docs/plans/202612/927-build-debug-prove-plan.md` Tasks 1-3 must supply the shared detached-checkout executor, exported `proveAtParent`, leaf JUnit classification and registered `tests prove --file --workflow --artifact` command. Check those symbols / command flags in the built source and CLI, and require its named runner, command and already-fixed completion tests to pass. Group 2 waits if any producer is unavailable; it creates no second runner. Coordinate `#1013`'s engine-derived `test-run` verdict / `loops next` interface and `docs/plans/202611/1030-later-scope-passing-plan.md` summary precedence in either landing order.

### Conditional

- [x] **Secrets & Env Vars:** not applicable — no new credential or service account.
- [x] **Schema State:** `docs/data-schema.md` describes checkout status events and private receipts; this change extends file evidence, not a database.
- [x] **Architecture & UI:** existing CLI / workflow / runner boundaries apply; there is no user interface change.
- [x] **Observability:** reuse `[bkit-tests]` / `[bkit-steps]` diagnostics and engine-owned status evidence per `docs/observability.md`.
- [x] **Deployments & Setup:** preserve existing unit / integration CI lanes, compiled output and install rendering. No CI configuration or setup change is needed.
- [x] **Notifications:** not applicable — no alert or toast.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the owner has ticked its confirmation.
- [ ] **Breaking Changes confirmed:** the owner has ticked its confirmation.
- [ ] **Open Questions confirmed:** the owner has accepted the assumptions.
- [ ] **Security & Privacy checked:** applicable input and evidence controls are verified.
- [ ] **Reuse Inventory complete:** every capability has searches and a decision.
- [ ] **Reuse reasons:** each created file has a justified `NEW` row; this plan creates no production or test file.
- [ ] **Gate 1 — Verified:** every item above, every Core item and applicable Conditional item is checked. The three human confirmations require the owner's recorded confirmation; their boxes remain unchecked until then.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes — CLI, workflow and test runner boundaries | `docs/architecture.md` § Package boundaries, § File placement (reconsulted during review merge) | Covered | Define proof records with their first writer, preserve shared exports / import direction and land workflow commands before their completion integrations. Tasks 5-7. |
| Technology | `docs/technology.md` | Yes — Node, TypeScript, pnpm, Vitest and generated output | `docs/technology.md` § Stack, § Build & Output, § Conventions (reconsulted during review merge); `docs/plans/202612/logs/980-debug-reproduced-bug/related-knowledge.md` text-ceiling and instruction-store entries | Covered | Preserve exact current workflow / prompt folder word totals in Tasks 2 and 7; maintain clause text and local entries, and check the existing text ceiling without a raise or exception. |
| Security | `docs/security.md` | Yes — agent-authored paths and subprocess evidence | `docs/security.md` § Trust boundaries, § Input validation, § PII | Covered | Validate paths / identities, use argv, keep private identifiers and raw logs out of public summaries. |
| Testing | `docs/testing.md` | Yes — assertion proof and CLI boundary tests | `docs/testing.md` § Tiers this project has, § Test data, § Test reports, § Validated means executed; § Which tier does a behaviour need? and § Test first (reconsulted during review merge) | Covered | Keep passing checks as regressions, explicitly take over the prerequisite ordinary-YES no-op test, and cover mixed named-case results, header compatibility and timing. Unit for decisions and Integration for real Git / subprocess / status boundaries; no external or deployed boundary requires @live. |
| Data schema | `docs/data-schema.md` | Yes — status events and proof receipts | `docs/data-schema.md` § Checkout records, § Private outbox records (reconsulted during review merge) | Partial | Define the proof event before its first writer; specify empty / legacy assertion headers and document fields and links in Task 8. No database migration or history rewrite. |
| Observability | `docs/observability.md` | Yes — unproven reasons and interrupted proof | `docs/observability.md` § Signals, § Correlation, § Log Format (reconsulted during review merge) | Covered | Preserve engine / harvest step duration with explicit mark-membership and timestamp tests in Task 6; describe outcomes in Task 8 under existing noun prefixes. |
| Deployments | `docs/deployments.md` | Yes — generated distribution and existing lanes | `docs/deployments.md` § Release path, § Branch protection, § Dev rollback runbook | Covered | Use current static / unit / integration checks; no lane change. |
| Capabilities | `docs/capabilities.md` | Yes — one owner per runner capability | `docs/capabilities.md` § Reading the register, § Register | Partial | Register is large; only runner / workflow ownership is relevant. Refresh generated register in Task 8 if edges change. |
| Design | `docs/design.md` | No — no UI or visual change | `.agents/docs.md` § Project Documents | Not applicable | None. |
| Setup / noise | `docs/setup.md`, `docs/noise.md` | No — no install prerequisites or signal downgrades change | `.agents/docs.md` § Project Documents | Not applicable | None. |
| Notifications | None indexed | No — no alerts or toasts | `.agents/docs.md` § Project Documents | Not applicable | None. |

## Data Schema Integration

Use the existing Git-backed status journal and private proof execution files. No database, remote schema or install migration is introduced.

### Data Schema Usage

- **Input (Read):** active debug run and attempt; engine-prepared source snapshot; current-generation reproduction artifact; named test file, exact runner test identity and expected assertion text; engine JUnit cases; selected-CI metadata; existing fix / soak / test rows.
- **Output (Write):** engine-only `reproduction-check` status marks and private execution evidence, linked to the ordinary reproduction completion row. Existing summary and handover artifacts carry confirmed / unproven reasons.

### Data Schema Changes

- **ADD:** `reproduction-check` engine marks with `phase: prepared | verified`, active workflow/run/attempt and CI generation, `baseline` snapshot SHA, artifact path, and outcome `proven | unproven` on verified marks. Verified marks include artifact/test content hashes, exact file/name/expected assertion, observed named-case outcome, bounded detail and receipt identity. Missing or mismatched fields never authorize completion.
- **ADD:** a machine-readable `Assertions:` header on ordinary `YES` reproduction artifacts, one JSON array of `{file, name, expected}` records matching `Tests:` one-to-one. `expected` is a nonempty distinctive literal from the reported behavior's expected failing assertion, matched against the executed assertion’s diagnostic after the runner identifies it as the cause of failure in that test body. A diagnostic match alone leaves the claim unproven. New `NO` / `ALREADY_FIXED` artifacts and command rewrites emit `Assertions: []`. Reproduction-specific validation accepts their legacy missing header while requiring every other declared field. Legacy ordinary `YES` without assertion records becomes unproven `NO` on recheck. Use existing `Tests:` identity syntax and keep the already-fixed proof and `Fixed in:` semantics unchanged.
- **MODIFY:** ordinary reproduction completion links its accepted engine proof. `Reproduced: NO` stores the explicit unproven reason, while ordinary `YES` requires all named tests to be proven. Register the mark as engine-only and exclude it from step timing in both engine and harvest readers.
- Existing history remains readable. An unfinished reproduction or a legacy ordinary `YES` with no current proof cannot newly finish as accepted reproduction. No historical ledger or status rewrite is planned.

## Reuse Inventory

Searches used language-server definitions, references and symbol overviews for `buildSummary`, `tests.ts` and `tests-base.ts`, then worktree text searches. The language server remained attached to the main checkout because project activation was unavailable; all task paths were corroborated in the issue worktree. `rg -l 'Reproduced|REPRODUCE_ATTEMPT|tests prove|ALREADY_FIXED'` across workflow, prompt and template sources found the debug workflow and reproduce prompt. Framework built-ins are Node subprocesses, Git detached worktrees and the existing package-script runner; none owns bkit's evidence policy. `docs/capabilities.md` confirms the workflow command / runner ownership.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Truthful summary verdict and next step | `.bkit/core/engine/commands/workflow/summary.ts` | LSP `buildSummary` / references; `rg -n 'reproText\|notReproduced\|nextStep'` | `buildSummary`, called by `summaryVerb` in `workflows.ts` | EXTEND | Add no-fix distinctions before final verdict calculation; preserve unresolved-failure precedence. Task 1. |
| Summary regression tests | `.bkit/core/engine/commands/workflow/summary.test.ts` | `rg -n 'Reproduced\|debug'`; existing reproduction tests read | Existing summary fixtures | EXTEND | Exercise row/artifact sources and all relevant history shapes. Task 1. |
| Debug routing and proof orchestration | `.bkit/core/workflows/bkit-debug.md` | Full contract-source search and Step 3 / 5 / Failure Path reads | Existing counters route, handover and Step 5 | EXTEND | First correct route, then prepare / verify proof around worker dispatch. Tasks 2 and 7. |
| Workflow route and proof-order checks | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | `rg -n 'bkit-debug\|Failure Path'` and existing route checks | Workflow shape assertions | EXTEND | Check route and proof-before-finish, including rerun after reask. Tasks 2 and 7. |
| Rendered routing and provider parity | `.bkit/core/engine/render/trackers.test.ts` | Read real workflow source render tests | Existing tracker / host render harness | EXTEND | Assert actual rendered route; baseline regeneration is generated output, never a red-first test. Task 2. |
| Render baseline | `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt` | Existing debug snapshot opened | Generated debug snapshot | EXTEND | Regenerate after source changes. Tasks 2 and 8. |
| Instruction wording and synchronization | `.bkit/instructions.md` | `rg -n 'bkit-debug\|REPRODUCE_ATTEMPT'`; debug clause read | Existing shared wording and tooling | EXTEND | Sync source-owned clauses. Tasks 3 and 7. |
| Instruction checks | `.bkit/core/engine/tools/instructions.test.ts` | Existing debug instruction coverage read | Existing instruction / clause checks | EXTEND | Assert route and proof contracts; do not test a regenerated baseline as red. Tasks 3 and 7. |
| Proof preparation, parsing and command dispatch | `.bkit/core/engine/commands/workflow/tests.ts` | LSP overview; `rg -n 'judgeRed\|runTestFile\|testsCommand\|snapshotTree'`; `#927` proof task | `testsCommand`, `judgeRed`, `snapshotTree` and planned `tests prove` | EXTEND | Add ordinary proof mode and prepare phase to the same command. Task 5. |
| Exact-revision execution | `.bkit/core/engine/commands/workflow/tests-base.ts` | LSP overview; `rg -n 'safeRelative\|withCleanup\|runTestFile'`; `#927` shared runner | Shared detached-checkout execution planned by `#927` | EXTEND | Generalize its execution to an explicit prepared revision; keep parent-commit callers unchanged. Task 5. |
| Assertion classification | `.bkit/core/engine/commands/workflow/junit.ts` | Read `runTestFile`, case message/detail parser and `judgeRed` caller | Existing JUnit case parser and runner | EXTEND | Use structured named-case failures and assertion signals; no new parser or runner. Task 5. |
| Proof command tests | `.bkit/core/engine/commands/workflow/tests.test.ts` | Existing command imports and test harness read | Colocated parser / command tests | EXTEND | Cover ordinary assertion metadata and preserve already-fixed behavior. Task 5. |
| Real revision / runner tests | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | Read temporary Git / CLI fixtures and cleanup | Existing real-checkout tests | EXTEND | Verify actual failing assertion, runner marker, source preservation and cleanup. Task 5. |
| Evidence-bound reproduction completion | `.bkit/core/engine/commands/workflow/steps.ts` | `rg -n 'fields.Reproduced\|parentSha'`; completion block read | Existing reproduction field extraction and `#927` proof validation | EXTEND | Require matching ordinary proof before accepted `YES`; carry unproven `NO` detail. Task 6. |
| Completion tests | `.bkit/core/engine/commands/workflow/steps.test.ts` | Existing scratch command / artifact harness read | Colocated step completion tests | EXTEND | Reject missing/stale/wrong proof without writing accepted completion. Task 6. |
| Status row ownership | `.bkit/core/engine/ledgers/status.ts` | Read `Step`, `StatusRow`, `ENGINE_ROW_TYPES` | Existing engine-owned event mechanism | EXTEND | Define / register ordinary proof marks with their first writer in Task 5; add completion links in Task 6 without weakening older-proof guards. |
| Generic status writer and CI selection | `.bkit/core/engine/commands/workflow/status.ts` | Read `ciReproduced` and status command invocation path | Engine-only guard and active-generation flags | EXTEND | Refuse manual proof marks in Task 5 and count only completed accepted reproduction in Task 6. |
| Resume after interrupted proof | `.bkit/core/engine/commands/workflow/step-table.ts` | Read `resumePoint` | Existing resume table | EXTEND | Unfinished proof resumes Step 5 rather than skipping to tests. Task 6. |
| Step timing and harvest parity | `.bkit/core/engine/commands/workflow/run-facts.ts`, `scripts/harvest/bkit-harvest.mjs` | Read both `MARK_ROWS` sets | Parallel engine / harvest mark registries | EXTEND | Add the same evidence mark to both sets. Task 6. |
| Timing regression coverage | `scripts/harvest/bkit-harvest.test.mjs` | `rg -l 'MARK_ROWS\|step duration\|duration' scripts/harvest -g 'bkit-harvest.test.mjs'`; read timestamp fixture and `MARK_ROWS is the engine's` test | Existing Node test runner, `runRows` duration fixtures and engine-registry parity check | EXTEND | Assert unchanged harvest duration and explicit reproduction-check membership in both registries, rather than parity alone. Task 6. |
| Engine timing regression coverage | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | `rg --files` and `rg -l 'MARK_ROWS\|duration\|stepMinutes\|minutes'` scoped to `run-facts.test.ts`; read its existing timing imports / fixture harness | Existing `stepsBlock` / `minutesOf` Vitest tests | EXTEND | Assert exact full duration with proof marks between step boundaries. Task 6. |
| End-to-end CLI evidence handoff | `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` | Located with `rg --files`; read real CLI / Git consumer harness | Existing debug source-command integration fixture | EXTEND | Drive confirmed / unproven local and selected-CI proof through completion and summary after the source commands exist. Task 7. |
| Reproduction assertion metadata | `.bkit/core/prompts/bkit-debug-failure-reproduce.md` | Full contract-source read; `Tests:` / reported assertion output | Existing reproduce artifact and test-only worker | EXTEND | Name machine-readable assertion signals while keeping worker reproduction heuristics. Task 7. |
| Workflow / prompt / CLI catalogs | `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/cli.md` | Index docs and debug rows opened; `#927` catalog contract | Existing source catalogs and CLI generator | EXTEND | Update each source catalog with the source contract change. Tasks 3, 7 and 8. |
| Evidence and testing documentation | `docs/testing.md`, `docs/data-schema.md`, `docs/observability.md`, `docs/capabilities.md` | Documentation Consultation sections | Existing topic homes | EXTEND | Record runner proof, field links, diagnostics and generated edges. Task 8. |
| Distribution and installed mirrors | `dist/cli.js`, `.bkit/workflows.md` | Opened generated entry / installed catalog; `package.json` scripts | Existing build and upgrade commands | EXTEND | Rebuild the entire affected generated distribution and host mirrors from sources. Tasks 4 and 8. |

## Architecture & Component Changes

Keep proof policy in workflow commands and execution in the existing shared runner. No new module, package, service or scheduled task is introduced.

**Ledger rows:** `980-ordinary-reproduction-engine-proof`, `980-default-reproduction-mode`, `980-change-successful-fix-routing`

### Database Migrations

None.

### Verdict and routing

#### [MODIFY] `.bkit/core/engine/commands/workflow/summary.ts`

- **Existence Check:** source and `buildSummary` caller in `workflows.ts` opened.
- Detect `YES` / `NO` from the latest ordinary reproduction row or artifact; pair the accepted reproduction with the latest completed test round after it in journal order in the same active run and generation. An initial green round followed by accepted YES and an interruption provides no post-reproduction result. Check active-run remediation / soak presence. A proven `ALREADY_FIXED` result retains the proof plan's successful outcome.
- Add reproduced-green/no-fix failure; add explicit no-reproduction/no-fix concerns; override next step and suppress `Or:` only for the resulting `CONCERNS`. An unresolved failure retains handover, including diagnose / soak precedence covered by the related summary plan.

#### [MODIFY] `.bkit/core/workflows/bkit-debug.md`

- **Existence Check:** contract source, Step 3, Step 5 and Failure Path opened.
- In the current route, change `REPRODUCE_ATTEMPT` exit 1 to `failure-path` with `--max-exceeded`. If `#1013`'s `loops next` router is built, preserve it and implement this outcome there instead of restoring a counters block. Fixed-green runs retain Step 9 → Step 10 → Step 11.

Coordination contract: the existing loop module was opened, while debug routing is supplied by `#1013` and does not exist on this planning baseline. Its ordinary reproduced-green/no-fix branch must emit `next: failure` and `maxExceeded: true`, independent of interactive/headless mode. When that router lands first, the build's plan-current pass relocates Task 2's same behavior and tests to its existing router; when it lands later, that plan preserves this corrected outcome. This plan does not introduce a competing router or absorb the wider loop implementation.

### Ordinary reproduction proof

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests.ts`

- **Existence Check:** command registration, red classification, snapshot call sites and tests opened; `tests prove` is supplied by the coordinated proof implementation.
- Extend `tests prove --file --workflow=debug --artifact` with a new `--prepare` phase before worker dispatch. It captures the current source through the existing snapshot mechanism, binds the active reproduction attempt / CI generation / artifact path and writes an engine-only prepared mark. Re-entering the same prepared attempt reuses its baseline; it cannot silently replace it after candidate edits.
- The normal proof call validates the worker's `Tests:` and `Assertions:` records, rejects implementation edits since preparation, and copies only candidate test files into a detached checkout of the prepared snapshot. For every named case the runner must identify an assertion executed by that test body as the failure cause, and its assertion diagnostic must match the expected signal for ordinary proof to be `proven`.
- A missing named test, skipped case, pass, load error, unrelated failure, no report, missing runner, inaccessible revision or interrupted run yields unproven detail. Unsupported runner capabilities never fall back to a suite exit code. Reuse the proof plan's candidate-test cleanup, preserving existing uncommitted edits, and report `Reproduced: NO`; selected CI retains its existing Failure Path behavior.
- Preserve already-fixed verification unchanged; an ordinary failed assertion cannot satisfy an older-commit already-fixed receipt.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests-base.ts`

- **Existence Check:** safe paths / execution ownership opened and shared parent runner specified by `#927` consulted.
- Generalize the shared detached checkout execution to an explicit engine-prepared revision. The existing parent-proof wrapper continues resolving the fixing commit's parent. Use argv, safe regular files, current install policy and cleanup on every exit; never reset the working branch.

#### [MODIFY] `.bkit/core/engine/commands/workflow/junit.ts`

- **Existence Check:** `runTestFile` and structured case fields opened.
- Extend the existing JUnit reader to retain the declared runner’s case-level evidence identifying the failing assertion and its origin in the test body. If the report cannot distinguish a body assertion from a timeout, setup failure or skip, return unproven even when the diagnostic quotes the exact assertion.

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

- **Existence Check:** existing `fields.Reproduced` extraction opened.
- Verify current ordinary proof identity before completing `YES`; refuse missing or stale proof without an accepted completion, commit or post. Read artifact contents inside the proof command rather than requiring the workflow to hold fields before `steps finish`.

#### [MODIFY] `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/step-table.ts`

- **Existence Check:** engine-only row set, CI reproduction flags and resume path opened.
- Register `reproduction-check`, bind its completion link and require proof for newly accepted ordinary reproduction. Generic `status row` refuses that engine-owned mark. Interrupted proof resumes the reproduction check; finished accepted `YES` keeps existing test rerun behavior.

#### [MODIFY] `.bkit/core/engine/commands/workflow/run-facts.ts`, `scripts/harvest/bkit-harvest.mjs`

- **Existence Check:** both `MARK_ROWS` sets opened.
- Add the new proof mark to both registries so proof records do not distort step timing.

#### [MODIFY] `.bkit/core/prompts/bkit-debug-failure-reproduce.md`

- **Existence Check:** full reproduction contract read.
- Add the exact `Assertions:` records required for ordinary `YES`, derived from the worker's existing reported-symptom failing assertions. Preserve the existing test-only mandate, rewrite/path budgets and already-fixed output contract.
- Emit `Assertions: []` for new `NO` / `ALREADY_FIXED` artifacts. Reproduction-specific completion validation permits those branches' legacy missing field; an ordinary legacy YES without records is rechecked as unproven NO before completion.

### Tests, catalogs and generated output

#### [MODIFY] Existing test files named in Derived Test Matrix

- **Existence Check:** each target was located and its relevant harness opened. The debug evidence integration target is under `audits/workflows/`.
- Add focused module tests and non-mock temporary-consumer tests. The build-current check carries this behavior into an already-built coordinated engine router when necessary.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/cli.md`, `.bkit/instructions.md`

- **Existence Check:** source catalogs and instruction clause opened.
- Keep routing, proof command flags, artifact output and matching index rows aligned with workflow / prompt changes; use instruction and CLI generators for owned regions.

#### [MODIFY] `docs/testing.md`, `docs/data-schema.md`, `docs/observability.md`, `docs/capabilities.md`

- **Existence Check:** relevant topic sections opened.
- Document evidence, exact named-case proof, runner limitations and rejection diagnostics in their existing homes.

#### [MODIFY] `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`, `dist/cli.js`, `.bkit/workflows.md`

- **Existence Check:** generated artifacts opened.
- Rebuild affected `dist/` files and re-render all installed host mirrors through build / upgrade. The listed entrypoints represent generated trees, not permission to hand-edit mirrors.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None — extend the existing command and artifacts in place. The ordinary-`YES` no-op inside the proof command is replaced as a branch, not retained as a second implementation or exported artifact. No existing file is superseded.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` | Tasks 3 and 7 update the debug catalog / index with truthful verdicts and engine proof before accepted reproduction. |
| `.bkit/core/.bkit/prompts.md` | Task 7 updates the reproduce prompt's row for named assertion output. |
| `.bkit/core/.bkit/cli.md` | Task 8 syncs proof command flags and describes prepare / verify I/O. |
| `.bkit/instructions.md` | Tasks 3 and 7 synchronize shared instruction wording after source edits. |
| `docs/testing.md` | Task 8 documents exact-case assertion proof, real-checkout boundary fixtures and unproven unsupported runners. |
| `docs/data-schema.md` | Task 8 records ordinary proof marks, baseline / hash links, completion links and private receipt evidence. |
| `docs/observability.md` | Task 8 records proof outcomes and bounded rejection diagnostics under existing prefixes. |
| `docs/capabilities.md` | Task 8 refreshes generated runner ownership / graph edges when changed. |
| `.bkit/workflows.md` and all installed host catalogs / workflow mirrors | Tasks 4 and 8 regenerate from canonical sources through upgrade; no direct mirror edits. |

No new document kind or scheduled task is introduced; `.agents/docs.md` already indexes these topic homes. Ledger rows are written during planning and are not runbook work.

## Rollback Strategy

Code-only — `git revert` is sufficient. Revert the engine, workflow / prompt sources, catalogs and their generated output together. Preserve prior status records and private evidence; they remain historical facts. Rebuild and upgrade the reverted source so consumers do not receive mismatched proof fields. Reverting only completion guards while leaving proof claims accepted would restore false success, so treat the proof command and completion guard as one rollback unit. No database or remote migration is involved.

## Agent Execution Runbook

Build the two groups in order. Each group stays within 5 tasks / 25 `TEST FIRST` entries; each task stays within 10 entries in 3 test files. One PR for all tasks is fine. No commit arrangement or merge method is a gate.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Correct no-fix verdicts and debug routing

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Enforce debug reproduced-green `FAIL`, `Reproduced: NO` message, and no-fix/no-repro/no-CI `CONCERNS` in `buildSummary`
  - **READ:** `docs/architecture.md`: preserve the workflow-command ownership boundary.
  - **READ:** `docs/technology.md`: preserve TypeScript and generated-output conventions.
  - **READ:** `docs/testing.md`: use Unit tests for summary history classification.
  - **READ:** `summaryVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: confirm all active-run metadata and test rows reach the summary.
  - **READ:** `docs/plans/202611/1030-later-scope-passing-plan.md`: preserve the later settled diagnose / soak failure precedence.
  - **READ:** `docs/plans/202612/927-build-debug-prove-plan.md`: preserve proven `ALREADY_FIXED` handling when that implementation is present.
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: read the latest reproduction from row fields or artifact text, pair accepted YES with the latest subsequent completed test round in the same active run and generation using journal order. Only a passing round so paired can trigger reproduced-green/no-fix failure. Detect remediation / soak and selected CI via `workflow-meta.ciSelection`, test `source: ci` or `scope: ci:*`; add reproduced-green/no-fix failure and explicit no-fix concerns, and select `[repro]` / suppress `Or:` only for `CONCERNS`.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: land all Task 1 matrix behaviors and update the existing missing-plan fixture so its debug case includes a legitimate passing fix or verifies only the missing-plan claim.
  - **DEPENDS ON:** None.
  - **DONE WHEN:** `buildSummary` returns `FAIL` on reproduced-green/no-fix, `CONCERNS` with explicit "nothing was reproduced and nothing was fixed" text and `[repro]` next step on `Reproduced: NO` and no-fix/no-repro/no-CI runs, `PASS` after a fix, and `summary.test.ts` passes; every Task 1 matrix row passes, including unrelated failures retaining handover, row-only/artifact-only evidence, each selected-CI source and already-fixed compatibility. The regression `debug with a fix step and passing tests stays PASS recommending /bkit-ship` passes on the existing and changed implementations; it requires no fabricated red.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `debug with Reproduced YES, passing tests, and no fix step ends FAIL with handover next step` fails when accepted YES followed by green in the same run and generation misses FAIL/handover. In the same case, reverse the journal order and interrupt after YES. Assert there is no post-reproduction result or reproduced-green failure reason. A green round from another run or generation also cannot qualify
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `debug with Reproduced NO ends CONCERNS stating nothing was reproduced and nothing was fixed` fails on omitting "nothing was reproduced and nothing was fixed" from the summary reasons
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `debug with no fix, no reproduce, and no selected CI run ends CONCERNS suggesting [repro]` fails on returning `PASS` and recommending `/bkit-ship`
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `debug no-fix concerns preserve unresolved failure handover` fails on a no-fix next-step override replacing an existing failure's handover
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `debug reproduction evidence works from status rows and artifact headers` fails on an unread artifact hiding row-only YES or NO
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `debug selected CI and proven already-fixed histories retain their existing classification` fails on selected CI evidence being classified as a local no-reproduction run or older-commit proof losing its successful outcome

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Route reproduced-green no-fix runs to Failure Path with handover and refresh the render baseline
  - **READ:** `docs/architecture.md`: canonical workflow sources own routing instructions.
  - **READ:** `docs/technology.md`: regenerate rendered artifacts from source.
  - **READ:** `docs/testing.md`: use source-contract Unit checks and real render Integration checks.
  - **READ:** `.bkit/core/workflows/bkit-debug.md`: preserve Failure Path `--max-exceeded`, local `NO` summary and selected-CI `NO` failure routes.
  - **READ:** `.bkit/core/engine/commands/workflow/loops.ts`: identify whether the coordinated engine debug router has been built; preserve its single-router interface when present.
  - **READ:** `docs/plans/202612/logs/980-debug-reproduced-bug/related-knowledge.md`: apply the word-neutral workflow / prompt remedy and instruction-store maintenance rules.
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: change current Step 3 `REPRODUCE_ATTEMPT --exceeded=step-10` to `--exceeded=failure-path`, route exit 1 through `--max-exceeded` without an owner question and preserve successful-fix routing. If the engine-router plan has already replaced that block, consume its equivalent failure outcome and retain its command.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: assert the actual Step 3 route reaches Failure Path with handover and preserves local / selected-CI `NO` behavior.
  - **UPDATE:** `.bkit/core/engine/render/trackers.test.ts`: add a behavior assertion over rendered Step 3 routing, separate from snapshot comparison.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: regenerate the source-derived baseline after the routing change.
  - **UPDATE:** `.bkit/instructions.md`: update matching clause text and existing local entries with the Step 3 source edit, adding new entries and deleting removed ones; preserve the current workflow folder word total with scoped edits in the changed source file.
  - **DEPENDS ON:** 1.
  - **DONE WHEN:** `bkit-debug.md` Step 3 routes reproduced-green no-fix runs to **Failure Path** with `--max-exceeded`, `bkit-debug.none.txt` is updated, and `workflow-shape.test.ts` and `render/trackers.test.ts` pass; both Task 2 matrix rows pass and the route does not ask the owner in interactive or headless renders. An already-built engine router is preserved and tested for the same failure / `maxExceeded` result. `pnpm bkit:text:ceiling check`, the instruction tool report, `instructions-coverage.test.ts` and `instructions-sources.test.ts` pass with unchanged workflow / prompt folder word totals, no ceiling raise and no gate exception.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `debug Step 3 routes reproduced green tests with no fix to Failure Path instead of Step 10` fails on Step 3 passing `--exceeded=step-10` and routing exit 1 to Step 10
    - `.bkit/core/engine/render/trackers.test.ts` `bkit-debug none render baseline matches Step 3 failure-path routing` fails on the actual rendered Step 3 route still choosing `step-10` rather than Failure Path with `--max-exceeded`; the assertion checks rendered behavior independently of regenerated snapshot bytes

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Align the debug routing catalog and shared instructions
  - **READ:** `docs/architecture.md`: edit source catalogs and generate installed copies.
  - **READ:** `docs/technology.md`: preserve instruction synchronization conventions.
  - **READ:** `docs/testing.md`: use Unit instruction-contract checks.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update Local discovery loop, Step 3, Step 5 and Failure Path to describe `FAIL` plus handover for reproduced-green/no-fix, explicit `NO` concerns and local no-fix/no-repro/no-CI concerns.
  - **UPDATE:** `.bkit/instructions.md`: inspect the instruction tool's dry-run report, edit shared clause text in its store, add genuinely new local entries and remove deleted entries, then synchronize expected debug route wording with `pnpm instructions:sync`; require a second sync to write nothing.
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: assert source-owned debug routing clauses state the corrected route, stay synchronized and match the canonical workflow catalog; the catalog assertion remains red after Task 2's source / store maintenance until Task 3 changes its catalog.
  - **DEPENDS ON:** 2.
  - **DONE WHEN:** `workflows.md` and `.bkit/instructions.md` match the new routing and summary contract, and `instructions.test.ts` passes; the Task 3 matrix row passes without testing a regenerated baseline as its sole behavior signal.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `bkit-debug Step 3 routing stays synced in .bkit/instructions.md` fails on the canonical workflow catalog still permitting a reproduced-green run to reach Step 10 after Task 2 corrects the source / instruction store; synchronization, catalog parity and the explicit Failure Path invariant are all asserted

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Rebuild and verify the first group's distribution and installed mirrors
  - **READ:** `docs/architecture.md`: generated distribution / host mirrors follow canonical sources.
  - **READ:** `docs/technology.md`: use the declared build and upgrade commands.
  - **READ:** `docs/testing.md`: use the affected-file checks and scratch-consumer verification.
  - **READ:** `docs/deployments.md`: preserve the current verification and release boundaries.
  - **UPDATE:** `dist/cli.js`: run `pnpm build` and retain all affected compiled output together.
  - **UPDATE:** `.bkit/workflows.md`: run `pnpm tsx .bkit/core/engine/cli.ts upgrade` to regenerate installed catalogs and all provider mirrors from the group sources.
  - **DEPENDS ON:** 1, 2, 3.
  - **DONE WHEN:** `pnpm build` succeeds, `pnpm tsx .bkit/core/engine/cli.ts upgrade` and `bkit check` report zero drift, and `summary.test.ts`, `workflow-shape.test.ts`, `render/trackers.test.ts`, and `instructions.test.ts` all pass; a fresh scratch consumer using the built CLI produces explicit no-fix concerns and reproduced-green/no-fix failure from representative status histories.
  - **TEST FIRST:** n/a — generated build output, rendered mirrors and verification only; behavior tests land in Tasks 1-3.

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Verify ordinary reproduction before accepting its claim

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Prepare the pre-fix snapshot and verify the named ordinary regression assertion
  - **READ:** `docs/architecture.md`: keep shared detached-checkout execution in the existing runner.
  - **READ:** `docs/technology.md`: use Node argv and the declared project runner without stack-specific additions.
  - **READ:** `docs/security.md`: validate artifact / test identities, safe regular paths and bounded diagnostics.
  - **READ:** `docs/testing.md`: run Unit parser checks and Integration tests with real Git / subprocess / JUnit evidence.
  - **READ:** `docs/data-schema.md`: bind the prepared snapshot and verified proof fields to the active run.
  - **READ:** `docs/observability.md`: record unavailable and unproven outcomes with the owning command's prefix.
  - **READ:** `docs/plans/202612/927-build-debug-prove-plan.md`: use its built and verified shared runner and `tests prove` branch, preserving already-fixed proof.
  - **READ:** `.bkit/core/engine/commands/workflow/steps.ts`: preserve existing completion links while defining the proof record before its first writer.
  - **UPDATE:** `.bkit/core/engine/ledgers/status.ts`: define and register engine-only prepared / verified `reproduction-check` fields with the command that first writes them; leave accepted completion linking to Task 6.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.ts`: refuse generic writes of the engine-owned proof mark, preserving existing row ownership and active-run selection.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.ts`: generalize the shared revision executor to the engine-prepared snapshot while preserving parent-proof callers and cleanup.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: add `tests prove --prepare`, immutable per-attempt baseline capture, ordinary `Tests:` / `Assertions:` validation, exact named-case expected-assertion verification and explicit unproven outcomes; refuse worker implementation edits, preserve pre-existing edits during candidate cleanup and retain already-fixed behavior.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/junit.ts`: retain authoritative runner evidence that the named test body executed an assertion and that this assertion caused the failure. Match its diagnostic to the expected signal only after establishing that origin. Same-case timeouts, setup-hook failures and skips stay unproven even when their diagnostics quote the expected assertion. If the current runner cannot distinguish the cause, return unproven.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: land ordinary claim / assertion validation and already-fixed compatibility checks; take over the prerequisite test `tests prove exits 0 with checked false when the reproduce artifact claims no fixing commit or has an unfinished stub header`, splitting its ordinary YES branch into real assertion proof while retaining unchecked NO / unfinished stubs and already-fixed behavior.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: land the engine-only proof-mark write guard test with the event's first writer.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`: land real pre-fix Git snapshot and runner cases with a marker written only when the real named test executes; assert exact failure identity/message, original checkout bytes and temporary-worktree cleanup.
  - **DEPENDS ON:** 4.
  - **DONE WHEN:** all Task 5 matrix rows pass; ordinary proof is accepted only for every named expected assertion on the prepared pre-fix snapshot, all unproven classes are explicit, existing already-fixed proof tests still pass, and candidate handling preserves pre-existing / unrelated bytes. Mixed results across named tests remain collectively unproven. The shared runner and `tests prove` from prerequisite Tasks 1-3 are built and verified before this task changes them; existing exports and import direction remain intact, and existing `tests base --diagnose`, base comparison, build red / green and parent-proof regression tests pass. New NO artifact rewrites emit `Assertions: []`, and generic status writes cannot produce proof marks.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `ordinary reproduction requires exact safe test and assertion records` fails on an ordinary YES with missing, malformed, ambiguous or escaping assertion metadata being accepted
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `ordinary proof keeps already-fixed verification distinct` fails on a failed ordinary assertion satisfying the already-fixed parent-proof branch or on ordinary YES remaining an unchecked no-op
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `tests prove exits 0 with checked false when the reproduce artifact claims no fixing commit or has an unfinished stub header` fails on its rewritten ordinary YES case remaining unchecked instead of obtaining named assertion proof, while its NO / unfinished-stub cases retain their no-op assertions
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `ordinary proof marks cannot be written through status row` fails on a generic status command manufacturing accepted ordinary proof
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `ordinary proof captures the pre-worker snapshot once and preserves existing edits` fails on candidate changes replacing the prepared baseline or pre-existing edits being lost
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `ordinary proof observes the named assertion at the prepared revision` uses a genuine failing body assertion as its positive control. In the same parameterized case, use the same test identity and expected assertion text in timeout, failing setup hook and skip diagnostics. Only the executed failing assertion yields proven evidence. A report with ambiguous cause remains unproven
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `ordinary proof leaves passing missing and load-only cases unproven` fails on a pass, missing case or import error being counted as reproduction
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `ordinary proof rejects other-test and wrong-assertion failures` fails on a different test's failure or unrelated assertion being counted as the reported behavior; parameterized multi-case inputs also fail on accepting an aggregate where one named test proves its expected assertion and another passes or fails differently
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `ordinary proof reports unavailable runner and revision without accepted evidence` fails on accepting the claim when its runner or prepared revision cannot execute
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `ordinary proof cleans interrupted worktrees and rejects implementation edits` fails on leaked proof worktrees, changed source being accepted or unrelated checkout bytes being altered

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Bind ordinary reproduction completion and resume to engine-owned proof
  - **READ:** `docs/architecture.md`: completion remains a workflow command responsibility.
  - **READ:** `docs/technology.md`: preserve the existing engine event / command structure.
  - **READ:** `docs/security.md`: only the engine may authorize proof; reject stale / foreign evidence.
  - **READ:** `docs/testing.md`: use Unit checks plus real CLI / journal Integration paths.
  - **READ:** `docs/data-schema.md`: preserve existing run, attempt, CI generation and receipt joins.
  - **READ:** `docs/observability.md`: retain bounded proof diagnostics and timing semantics.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: accept ordinary YES only when the verified current proof matches baseline, attempt, CI generation, artifact and test contents; link that proof and propagate unproven NO detail without accepting a false claim.
  - **UPDATE:** `.bkit/core/engine/ledgers/status.ts`: add accepted completion links to the engine-owned proof record defined by Task 5.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.ts`: keep current-generation accepted reproduction selection aligned without weakening Task 5's engine-only write guard.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/step-table.ts`: resume interrupted or unproven incomplete reproduction at Step 5; retain finished YES / already-fixed rerun behavior.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.ts`: classify `reproduction-check` as a timing mark.
  - **UPDATE:** `scripts/harvest/bkit-harvest.mjs`: add the same timing mark, preserving engine / harvest parity.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: make only the reproduction Assertions field conditionally validated: ordinary YES requires populated exact records at proof / completion, new NO / ALREADY_FIXED use an empty array, and legacy NO / ALREADY_FIXED may omit it. Legacy ordinary YES without records is rechecked as unproven NO before finish; all other declared headers retain validation.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: land proof-link, stale-evidence and conditional-header validation tests with explicit new-header prompt fixtures; preserve the Task 5 engine-only write test as a passing regression.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: add prepared / verified proof marks between real step timestamps and assert the full expected engine step duration plus explicit mark membership.
  - **UPDATE:** `scripts/harvest/bkit-harvest.test.mjs`: add the matching timestamp fixture and assert the full expected harvest duration plus explicit reproduction-check membership in both registries and their parity.
  - **DEPENDS ON:** 5.
  - **DONE WHEN:** all Task 6 matrix rows pass through real completion / resume / summary calls; no missing, mismatched or stale proof can write an accepted YES row or its commit/post, confirmed proof does write its linked YES row, unproven local results state nothing was reproduced and nothing was fixed, selected-CI unproven results fail, and existing engine / harvest mark parity checks pass. Explicit new-header fixtures verify NO / proven ALREADY_FIXED completion and legacy header handling before Task 7 changes the source prompt; full source-workflow integration cases land in Task 7 after its commands exist. Prepared / verified marks preserve the expected full duration in both timing readers and belong to both registries.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `ordinary YES completion requires current matching engine proof` fails on completing an unverified claim or accepting proof for another run, attempt, generation, revision, artifact or test contents
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `reproduction assertion header preserves NO already-fixed and legacy completion` fails on an explicitly declared Assertions header making NO or proven ALREADY_FIXED invalid when empty or absent on legacy artifacts, or on a missing header authorizing ordinary YES without proof
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `reproduction proof marks preserve the full engine step duration` fails on prepared / verified proof marks replacing the preceding real step boundary and truncating its expected duration or on reproduction-check missing from the engine mark registry
    - `scripts/harvest/bkit-harvest.test.mjs` `reproduction proof marks preserve full harvest duration and registry parity` fails on proof marks truncating the expected harvest duration or reproduction-check being absent from either mark registry despite equal sets

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Carry the proof contract through the reproduction prompt, workflow and catalogs
  - **READ:** `docs/architecture.md`: canonical sources own agent contracts and catalogs.
  - **READ:** `docs/technology.md`: preserve host-independent sources and generated mirrors.
  - **READ:** `docs/security.md`: keep external bug context as evidence and validated schema input.
  - **READ:** `docs/testing.md`: source-contract Unit checks cover command ordering and artifact shape.
  - **READ:** `docs/data-schema.md`: describe exact assertion / proof links consistently.
  - **READ:** `docs/observability.md`: report unproven evidence without private payloads.
  - **READ:** `docs/plans/202612/logs/980-debug-reproduced-bug/related-knowledge.md`: preserve workflow / prompt folder word totals and hand-maintain instruction clauses / genuinely new or removed local entries.
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: prepare proof before dispatch, run verification before every completion attempt / reask, consume only engine-verified fields after finish, preserve Step 3 failure / successful-fix routes, local NO concerns and selected-CI NO failure. No new owner question is added.
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-reproduce.md`: add the `Assertions:` JSON header with one exact file/name/expected failing assertion per ordinary YES `Tests:` entry and `[]` for NO / ALREADY_FIXED; preserve current test-only worker behavior and already-fixed proof semantics. Keep exact current prompt / workflow folder word totals with scoped edits in the changed files.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update the matching debug row / index for prepare and verify ordering and supported runner limitations.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: update the reproduce row for exact assertion metadata.
  - **UPDATE:** `.bkit/instructions.md`: edit shared clause text in the store, add genuinely new local entries for prepare / verify lines, remove deleted entries and refresh existing local entries before checking and synchronizing sources; require a second sync to write nothing.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: land proof-order checks and retain Task 2's unchanged route test as a passing regression.
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: land prompt header / proof-order / shared wording checks and retain Task 3's unchanged routing invariant as a passing regression.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts`: after adding the source commands, drive the real CLI / workflow sequence through confirmed proof, unproven local NO, selected-CI unproven failure, interruption / resume and ordinary / already-fixed separation. Update every reproduction artifact producer and completion fixture, including prerequisite NO / ALREADY_FIXED fixtures, with the explicit empty array where applicable. Use a runner-reported named test and real assertion message matching Assertions, never a plain exit-1 script. Assert linked row / artifact contents, verdict and legacy compatibility.
  - **DEPENDS ON:** 6.
  - **DONE WHEN:** all Task 7 matrix rows pass; every current provider render prepares before worker dispatch, verifies before ordinary YES completion and keeps confirmed / unproven routes identical in interactive and headless runs; matching catalog rows and instruction clauses describe the same contract. Real completion / resume / summary calls accept matching proof, reject stale / cross-mode proof, report local unproven concerns and selected-CI failure, and preserve NO / proven ALREADY_FIXED completion with both new and legacy artifacts. The unchanged Task 2 test `debug Step 3 routes reproduced green tests with no fix to Failure Path instead of Step 10` and Task 3 test `bkit-debug Step 3 routing stays synced in .bkit/instructions.md` remain passing regressions without fabricated reds. `pnpm bkit:text:ceiling check`, the instruction tool report, `instructions-coverage.test.ts` and `instructions-sources.test.ts` pass with exact existing folder word totals, no ceiling raise and no gate exception.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `debug prepares and verifies ordinary proof before every reproduction finish` fails on dispatch without a pre-fix snapshot or completion / reask that bypasses verification
    - `.bkit/core/engine/tools/instructions.test.ts` `debug reproduction assertion metadata and proof ordering stay aligned` fails on ordinary YES lacking exact assertion records or shared instructions omitting proof-before-completion
    - `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` `confirmed ordinary proof completes YES through the debug workflow` fails on a verified real assertion not producing the linked accepted reproduction row
    - `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` `unproven local reproduction ends with explicit no-fix concerns` fails on a passing or wrong named assertion being accepted as YES or summarized as fixed
    - `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` `unproven selected CI reproduction keeps the failure route` fails on an unproven selected-CI reproduction reaching successful summary
    - `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` `interrupted ordinary proof resumes before reproduction completion` fails on a prepared-only attempt resuming beyond proof or changing the prepared baseline
    - `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` `ordinary and already-fixed proof receipts cannot satisfy each other` fails on one proof mode authorizing the other mode's completion or an unproven old attempt satisfying a new claim
    - `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` `NO and proven ALREADY_FIXED complete with empty assertion records` fails on the new header blocking non-YES completion or changing the already-fixed receipt / verdict contract
    - `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` `resumed legacy reproduction headers follow proof compatibility rules` fails on an old YES without assertion records completing without proof, or on legacy NO / proven ALREADY_FIXED requiring a history rewrite instead of completing through the real workflow

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Document and regenerate the complete proof / verdict delivery
  - **READ:** `docs/architecture.md`: preserve current file placement and shared runner ownership.
  - **READ:** `docs/technology.md`: rebuild and render from canonical sources.
  - **READ:** `docs/security.md`: retain private proof evidence and bounded public diagnostics.
  - **READ:** `docs/testing.md`: validate generated output and real scratch-consumer behavior.
  - **READ:** `docs/data-schema.md`: update the existing record inventory.
  - **READ:** `docs/observability.md`: update outcome / refusal signal documentation.
  - **READ:** `docs/deployments.md`: retain existing CI / release lanes.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: run `pnpm cli:sync` and document the prepare / verify proof I/O contract.
  - **UPDATE:** `docs/testing.md`: document ordinary proof, exact assertion evidence, missing-runner unproven behavior and real-checkout fixture coverage.
  - **UPDATE:** `docs/data-schema.md`: document prepared / verified marks, baseline and content bindings, accepted completion link and private evidence.
  - **UPDATE:** `docs/observability.md`: document confirmed, unproven, unavailable and interrupted proof outcomes under existing owning-noun prefixes.
  - **UPDATE:** `docs/capabilities.md`: refresh the generated capability / module graph if new symbols or edges change it.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: regenerate the complete debug workflow baseline.
  - **UPDATE:** `dist/cli.js`: rebuild the complete affected compiled tree with `pnpm build`.
  - **UPDATE:** `.bkit/workflows.md`: regenerate all installed workflow / prompt / catalog mirrors using the source CLI upgrade.
  - **DEPENDS ON:** 5, 6, 7.
  - **DONE WHEN:** every Documentation Updates row is reflected in its canonical home, all matrix tests and affected existing tests pass, `pnpm build`, `pnpm bkit:check:dist`, CLI / instruction synchronization, render checks and `node dist/cli.js check` pass with zero drift; the deepest declared static-unit-integration gate passes in its normal build phase; a fresh scratch consumer's built CLI accepts a named pre-fix assertion and rejects a hollow / load-only candidate, and its final summary / handover shows the correct verdict. Generated `dist/`, snapshots and every provider mirror match the sources.
  - **TEST FIRST:** n/a — documentation and generated output / verification only; all behavior tests land in Tasks 5-7.

<!-- bkit:task 8 end -->

<!-- bkit:group 2 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every file is an extension of its Reuse Inventory candidate.
- [ ] **Extensions landed:** each inventory change lands in its named artifact.
- [ ] **No gate weakened:** assertion, status ownership and runner boundaries remain enforced.
- [ ] **Red before code:** each planned behavior test was recorded red before its task's implementation; Task 5 takes over the prerequisite ordinary-YES no-op test. Existing successful-fix and routing invariants remain passing regression checks.
- [ ] **Tests unchanged:** planned test assertions match recorded red evidence.
- [ ] **Unproven tests:** only an owner-authored exception can clear missing red proof; this plan authors none.
- [ ] **Gate 2 — Verified:** the runbook completion conditions are checked in the codebase.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row is in its owning task's completion conditions.
- [ ] **Sweep existing tests:** affected existing proof, summary, routing, resume and parity tests pass.
- [ ] **Sweep new tests:** every named planned test exists and passes.
- [ ] **Verify observability:** unproven and interrupted paths leave explicit bounded evidence.
- [ ] **Update documentation:** each listed canonical topic and generated mirror matches the delivery.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** each Documentation Updates row is complete.
- [ ] **Docs index accurate:** existing topic / workflow / prompt index rows remain accurate.
- [ ] **Gate 3 — Verified:** these advisory checks agree with runbook completion evidence.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `node dist/cli.js check` pass in the build phase's normal gate; this planning run executes no test suite.
- [ ] **Test Synchronization:** update existing summary, workflow-shape, instruction, renderer, proof-command, real-checkout and debug-evidence suites together, including coordinated already-fixed proof and summary failure precedence.
- [ ] **Build Configuration:** `tsconfig.json` excludes `**/*.test.ts`, which also covers `*.integration.test.ts`; tests and fixtures remain outside production output.
- [ ] **Unit:** run named `summary.test.ts`, `workflow-shape.test.ts`, `instructions.test.ts`, `tests.test.ts`, `steps.test.ts`, `run-facts.test.ts` and `scripts/harvest/bkit-harvest.test.mjs` through the declared file runner in their task phase; assert the changed verdict, exact assertion proof, conditional header compatibility, status ownership and full step-duration surfaces.
- [ ] **Integration:** run named `tests-base.integration.test.ts`, `audits/workflows/debug-ci-evidence.integration.test.ts` and `render/trackers.test.ts`; verify real temporary Git / subprocess / filesystem evidence, exact named assertion failure, journal / artifact outcome and cleanup. Provider interactions and agent reports remain fixtures; the runner / revision / completion boundary is real.
- [ ] **Generated output:** build, CLI / instruction sync, capability graph, provider render checks, `pnpm bkit:check:dist`, upgrade and `node dist/cli.js check` show no drift. A snapshot update alone is never red-first behavior evidence.
- [ ] **Input alignment requirement:** `.bkit/core/.bkit/workflows.md`, `.bkit/instructions.md`, `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`, `dist/`, and installed mirrors (`bkit upgrade`) stay aligned with zero `bkit check` drift.
- [ ] **Migrations:** None — the change has no database or remote migration.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** automated checks have actual command output and assert the matrix outcomes. These checks advise the build; the task completion conditions carry required work.

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks no merge or plan approval. These checks are not Gate 1 human confirmation.

- [ ] **Step 1:** In a fresh scratch consumer, prepare ordinary proof, write a regression test whose reported assertion fails on the prepared revision and run the built proof / completion commands. Inspect the named failure, baseline and linked YES row; verify the original source checkout remains intact.
- [ ] **Step 2:** Repeat the same scenario with a passing test, missing test, load error, wrong test and unrelated assertion. Inspect explicit unproven evidence, local NO concerns and the existing selected-CI failure route; no result says the bug was fixed.
- [ ] **Step 3:** Feed accepted ordinary reproduction followed by green tests without a fix into the built debug summary and workflow route. Inspect FAIL, handover and absence of an owner question. Then add a successful fix history and verify the existing successful route / shipping recommendation, subject to unresolved failures.
