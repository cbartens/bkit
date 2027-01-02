<!-- bkit:anchor
baseSha: 525787f01a66df5a400b5929a0850e3175eff1bc
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.2.0
-->

Verdict: PASS

<!-- verdict:end -->

# Truthful debug verdicts Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.
> **Rules:** Follow the approved scope and leave human-confirmation boxes unchecked.

## Context & Goals

Make debug outcomes follow evidence: a green suite without a fix does not establish a fix. Deliver the verdict and routing corrections, and preserve the test-routing and summary-precedence contracts of the related verdict plans.

**Related Issues:**

- #980 — Debug: a reproduced bug that tests do not catch ends as PASS (open) — https://github.com/cbartens/bkit/issues/980
- #1012 — Project goals audit (open) — https://github.com/cbartens/bkit/issues/1012
- #1025 — Build and debug: a fix cannot go green by weakening a test (open) — https://github.com/cbartens/bkit/issues/1025
- #1013 — Tests in workflows: engine reads the verdict and routes the round (open) — https://github.com/cbartens/bkit/issues/1013
- #1412 — Area: Workflow reviews, gates and checks (open) — https://github.com/cbartens/bkit/issues/1412
- #843 — Friction triage (open) — https://github.com/cbartens/bkit/issues/843
- #964 — Tech debt review (open) — https://github.com/cbartens/bkit/issues/964
- #927 — Build and debug: prove a passing planned test red on older code (open) — https://github.com/cbartens/bkit/issues/927
- #750 — Area: Workflows, delegation and decisions (open) — https://github.com/cbartens/bkit/issues/750
- #1080 — How to organise work in the tracker (open) — https://github.com/cbartens/bkit/issues/1080

## 👤 ⚠️ Acceptance Scenario

### Narrative

When `/bkit-debug [repro]` reproduces a bug (`Reproduced: YES`) and commits a reproducing test, and the very next Step 3 test run passes with no fix step having run, `/bkit-debug` currently routes `REPRODUCE_ATTEMPT` exit 1 to Step 10 (`--exceeded=step-10`) and closes with a `PASS` summary — telling the user the bug was fixed when the test failed to catch it (or the bug is intermittent) and nothing was fixed. In addition, when `/bkit-debug [repro]` reports `Reproduced: NO` on the local path, the summary prints only `- Reproduced: NO` without stating that nothing was reproduced and nothing was fixed; and when `/bkit-debug` runs without `[repro]` on a green test suite (no fix step, no reproduce step, and no selected CI run), `buildSummary` emits `PASS` recommending `/bkit-ship` even though `.bkit/core/.bkit/workflows.md` and decision `682-summaries-written-by-bkit` specify `CONCERNS`.

### Success Criteria

1. `bkit-debug.md` Step 3 sub-step 3 routes `REPRODUCE_ATTEMPT` exit 1 (`--exceeded=failure-path`) to **Failure Path** with `--max-exceeded` (triggering `handoverNeeded: true` and `debug-handover.md`) instead of Step 10, with no owner question in live or headless runs.
2. `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts` returns `FAIL` (with handover next step) when `workflow === "debug"`, `debug-failure-reproduce` reported `Reproduced: YES`, `debug-run-tests` ended `PASS`, and no fix step ran.
3. `buildSummary` returns `CONCERNS` with reason stating nothing was reproduced and nothing was fixed (and next step `/bkit-debug {ref} [repro]`) both when `Reproduced: NO` and when no fix step, no reproduce step, and no selected CI run exist.
4. Debug runs where a fix step ran and tests pass still end `PASS` recommending `/bkit-ship {ref}`, and runs with a selected CI run are not misclassified as no-fix/no-repro/no-CI.
5. A debug run whose latest passing test round ran no test ends `CONCERNS`, never `PASS`, and the reason says that no test ran.

The input's additional generated-output alignment requirement is implemented in Tasks 4 and 5 and checked in Verification Plan.

### Process Sketch

- **WHEN** a local run reports `Reproduced: NO` **→ THEN** the local result states nothing was reproduced and nothing was fixed.
- **WHEN** a `Reproduced: YES` run is followed by green tests without a fix **→ THEN** the run fails and writes a handover without asking the owner.
- **WHEN** a fix runs and the subsequent suite passes **→ THEN** the run retains its successful shipping recommendation.
- **WHEN** a local run has neither reproduction nor a fix nor selected CI evidence **→ THEN** the run reports concerns and recommends reproduction.

### Concrete Example

**Setup:** An operator runs `/bkit-debug [repro]` for a reported bug against a local green suite. The reproduction worker commits a reproducing test.

**Steps:**

1. The worker reports `Reproduced: YES` → the reproduction step finishes.
2. Step 3 passes without a remediation or soak step → the run takes Failure Path with `--max-exceeded` and writes `debug-handover.md`.

**Outcome:** The operator sees `FAIL` with a handover instead of a claim that the bug was fixed.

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
| A fix step ran, and the test command exits 0 while its JUnit reports hold no test (for example a filter that selects nothing) | The round's row carries `testsRun: 0`; `buildSummary` returns `CONCERNS` with the reason that no test ran. |
| The test command exits 0 and writes no JUnit report | The number of tests is unknown: the row carries no `testsRun`, and the verdict does not change. |

### Derived Test Matrix

`Type` follows `docs/testing.md` § Which tier does a behaviour need? Unit checks cover one module; Integration checks cross the real render boundary.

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
| `tests run` records `testsRun` from the JUnit reports of a run that exits 0, and leaves it out when there is no report | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 5 |
| `buildSummary` returns `CONCERNS` when a fix step ran and the latest passing round ran no test | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 5 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like. _(Confirmed by owner on 2026-12-16)_

## 👤 ⚠️ Breaking Changes & Naming Review

<!-- prettier-ignore -->
| Name or behavior | Change |
| --- | --- |
| Debug final verdicts | Reproduced-green/no-fix becomes `FAIL` with handover; local `NO` and no-fix/no-repro/no-CI become explicit `CONCERNS`. Passing after a successful fix remains `PASS`, subject to existing unresolved failures. |
| `testsRun` on the `debug-run-tests` row of `status.jsonl` | New optional field: the number of tests in the round's JUnit reports. A passing round with `testsRun: 0` makes the final verdict `CONCERNS`. |

No application schema, global layout, existing export name or CLI verb is removed.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above. _(Confirmed by owner on 2026-12-16)_

## 👤 ⚠️ Open Questions & Assumptions

No scope questions remain: the owner approved the no-fix verdicts and kept default reproduction separate.

- **Decided (owner, 2026-12-29):** This plan also covers a test run that passes without running a test (Success Criterion 5, Task 5). The confirmations dated 2026-12-16 do not cover the wording of that addition.

- **Assumption:** The test-routing plan may land before or after this change → if its router is present, its engine branch must carry the same reproduced-green failure outcome; restoring the deleted counters block would break the single-router contract.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above. _(Confirmed by owner on 2026-12-16)_

## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Approach | Decision and reason |
| --- | --- |
| Change the default reproduction mode | Excluded by the owner's scope decision. |

Preserve `#1013`'s authoritative `test-run` ingestion and its `next: failure`, `maxExceeded: true` routing if that implementation is present; otherwise the current counters branch implements the equivalent outcome.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Making `[repro]` the default whenever `/bkit-debug` holds an issue or failure description (Q2 part 2 of [#1012 — Project Goals audit: where bkit falls short, and what to change](https://github.com/cbartens/bkit/issues/1012); deferred to a separate issue per `980-include-no-fix-concerns-defer-default-repro`). | `Exempt` — the owner explicitly excluded the mode change; the current opt-in remains. | A separate owner-scoped cycle; deferral `980-default-reproduction-mode`. |
| How `@bkit-debug-failure-reproduce` decides whether it reproduced the bug, and engine proof of the named regression assertion before an ordinary `Reproduced: YES` is accepted. | `Exempt` — the owner split engine proof to v6.5 because it needs the shared proof runner from #927. | v6.5; deferral `980-ordinary-reproduction-proof-split`. |
| Changing routing when a fix step (`debug-failure-remediate` or `debug-failure-soak`) ran and tests pass. | `Exempt` — Success Criterion 4 explicitly preserves successful-fix routing; tests protect it. | Existing routing / summary contract; deferral `980-change-successful-fix-routing`. |

## Suggested Scope Expansion

These candidates add no runbook work.

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Prevent green fixes obtained by weakening tests | Open `#1025`; `#1012` audit references | Test runner, completion and reproduction test files | Keep in its dedicated hardening cycle. |
| Engine-owned test verdict / debug routing | Open `#1013` and its reviewed plan | Step 3, `steps.ts`, `loops.ts` | Coordinate interfaces and preserve its implementation in either landing order; do not absorb its wider progress / loop work. |
| Prove tests for already-fixed code | Open `#927` and its canonical plan | Summary | Preserve its already-fixed summary outcome in either landing order; its proof work stays in that plan. |
| Resolve diagnose failure from a later same-scope pass | `docs/plans/202611/1030-later-scope-passing-plan.md`; TRIAGED `903-diagnose-fail-resolved-by-later-passing-run` | Summary failure precedence | Preserve the current settled rules; this plan's no-fix concern never clears an unresolved failure. |
| Handover exit 9 / 11 reporting | Open failure `debug-failure-path-handover-exit-9-11-no-not-pushed-line` | Debug Failure Path | Keep separate; this plan triggers the existing handover route without redesigning publication error reporting. |
| Per-run debug attempt budgets | `docs/plans/202612/logs/980-debug-reproduced-bug/plan-related-issues.md` § #979 | `status.ts`, `steps.ts` and the debug workflow | Keep the budget-reset work in its own issue and preserve its active-run semantics if it lands first. |
| Enforce test-first reporting and prevent test weakening | `docs/plans/202612/logs/980-debug-reproduced-bug/plan-related-issues.md` § #1012, Q3-Q8; existing #1025 candidate | Test completion and summary verdicts | Keep separate; #1025 remains the test-weakening hardening candidate. |

Ledger queries read all matching fold winners with `nextCursor: null`; no additional in-scope audit finding is inferred from surrounding reports. The input names K5, Q2 part 1 and the ordinary-proof part of Q18 only; this plan covers K5 and Q2 part 1.

## Security & Privacy

None — no new routes, DB writes, secrets, or user input.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** `package.json` and `pnpm-lock.yaml` are accessible; this plan adds no package or lockfile change. Frozen-lockfile verification remains a build check.
- [x] **Dependency Versions:** `pnpm bkit:deps:outdated` exited `1` with available updates on 9 December: Vitest / coverage `5.1.0` → `5.1.2`, lint-staged `17.6.0` → `17.6.3`, oxlint-tsgolint `7.0.2006` → `7.0.2009`, Oxlint `1.92.0` → `1.96.0`, Prettier `3.9.10` → `3.10.1`, Node types `24.19.2` → `26.6.11`, cross-spawn `7.0.6` → `8.0.0`, Vite `6.4.5` → `8.4.0`. Installed Node `24.16.0`, pnpm `10.34.9`, TypeScript `7.0.2`, Vitest `5.1.0`, Git `2.56.0`, GitHub CLI `2.102.0` match the declared Node 24 / pnpm toolchain. No demonstrated blocking version mismatch; dependency upgrades add no scope.
- [x] **Existing-Solution Search (reuse over duplicate):** recorded in Reuse Inventory; bkit owns verdict classification and workflow state.
- [x] **User Context:** the issue input, source files, tests and coordination plans are accessible. No credential, deployment or application access is needed.
- [x] **Project Context:** read the issue decisions and relevant summary gotchas. Preserve current failure precedence.
- [x] **Project Documents:** the four required topics and relevant data, logging, capabilities and deployment topics were assessed below.
- [x] **Prerequisite Plans:** None — the plan builds independently. Coordinate `docs/plans/202612/927-build-debug-prove-plan.md`'s already-fixed summary outcome, `#1013`'s engine-derived `test-run` verdict / `loops next` interface and `docs/plans/202611/1030-later-scope-passing-plan.md` summary precedence in either landing order.

### Conditional

- [x] **Secrets & Env Vars:** not applicable — no new credential or service account.
- [x] **Schema State:** not applicable — the change reads existing status rows and artifact headers and adds no field.
- [x] **Architecture & UI:** existing CLI / workflow boundaries apply; there is no user interface change.
- [x] **Observability:** reuse the existing summary reasons per `docs/observability.md`; no new diagnostic.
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
| Architecture | `docs/architecture.md` | Yes — CLI and workflow boundaries | `docs/architecture.md` § Package boundaries, § File placement (reconsulted during review merge) | Covered | Preserve shared exports and import direction; keep routing in the canonical workflow source. Tasks 1-3. |
| Technology | `docs/technology.md` | Yes — Node, TypeScript, pnpm, Vitest and generated output | `docs/technology.md` § Stack, § Build & Output, § Conventions (reconsulted during review merge); `docs/plans/202612/logs/980-debug-reproduced-bug/related-knowledge.md` text-ceiling and instruction-store entries | Covered | Preserve exact current workflow / prompt folder word totals in Task 2; maintain clause text and local entries, and check the existing text ceiling without a raise or exception. |
| Security | `docs/security.md` | No — no new input path, subprocess or stored evidence | `docs/security.md` § Trust boundaries | Not applicable | None. |
| Testing | `docs/testing.md` | Yes — verdict and routing tests | `docs/testing.md` § Tiers this project has, § Test data, § Test reports, § Validated means executed; § Which tier does a behaviour need? and § Test first (reconsulted during review merge) | Covered | Keep passing checks as regressions. Unit for summary and routing decisions and Integration for the real render; no external or deployed boundary requires @live. |
| Data schema | `docs/data-schema.md` | Yes — the summary reads existing status rows | `docs/data-schema.md` § Checkout records (reconsulted during review merge) | Covered | None. No field, migration or history rewrite. |
| Observability | `docs/observability.md` | No — verdict reasons reach the existing summary; no new signal | `docs/observability.md` § Signals | Not applicable | None. |
| Deployments | `docs/deployments.md` | Yes — generated distribution and existing lanes | `docs/deployments.md` § Release path, § Branch protection, § Dev rollback runbook | Covered | Use current static / unit / integration checks; no lane change. |
| Capabilities | `docs/capabilities.md` | No — no runner or capability ownership changes | `docs/capabilities.md` § Reading the register | Not applicable | None. |
| Design | `docs/design.md` | No — no UI or visual change | `.agents/docs.md` § Project Documents | Not applicable | None. |
| Setup / noise | `docs/setup.md`, `docs/noise.md` | No — no install prerequisites or signal downgrades change | `.agents/docs.md` § Project Documents | Not applicable | None. |
| Notifications | None indexed | No — no alerts or toasts | `.agents/docs.md` § Project Documents | Not applicable | None. |

## Data Schema Integration

Use the existing Git-backed status journal. No database, remote schema or install migration is introduced.

### Data Schema Usage

- **Input (Read):** active debug run and attempt; current-generation reproduction row and artifact; selected-CI metadata; existing fix / soak / test rows.
- **Output (Write):** existing summary and handover artifacts carry the verdict reasons.

### Data Schema Changes

None. Existing history remains readable; no historical ledger or status rewrite is planned.

## Reuse Inventory

Searches used language-server definitions, references and symbol overviews for `buildSummary`, then worktree text searches. The language server remained attached to the main checkout because project activation was unavailable; all task paths were corroborated in the issue worktree. `rg -l 'Reproduced|REPRODUCE_ATTEMPT|tests prove|ALREADY_FIXED'` across workflow, prompt and template sources found the debug workflow and reproduce prompt. `docs/capabilities.md` confirms the workflow command ownership.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Truthful summary verdict and next step | `.bkit/core/engine/commands/workflow/summary.ts` | LSP `buildSummary` / references; `rg -n 'reproText\|notReproduced\|nextStep'` | `buildSummary`, called by `summaryVerb` in `workflows.ts` | EXTEND | Add no-fix distinctions before final verdict calculation; preserve unresolved-failure precedence. Task 1. |
| Summary regression tests | `.bkit/core/engine/commands/workflow/summary.test.ts` | `rg -n 'Reproduced\|debug'`; existing reproduction tests read | Existing summary fixtures | EXTEND | Exercise row/artifact sources and all relevant history shapes. Task 1. |
| Debug routing | `.bkit/core/workflows/bkit-debug.md` | Full contract-source search and Step 3 / 5 / Failure Path reads | Existing counters route, handover and Step 5 | EXTEND | Correct the route. Task 2. |
| Workflow route checks | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | `rg -n 'bkit-debug\|Failure Path'` and existing route checks | Workflow shape assertions | EXTEND | Check the route. Task 2. |
| Rendered routing and provider parity | `.bkit/core/engine/render/trackers.test.ts` | Read real workflow source render tests | Existing tracker / host render harness | EXTEND | Assert actual rendered route; baseline regeneration is generated output, never a red-first test. Task 2. |
| Render baseline | `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt` | Existing debug snapshot opened | Generated debug snapshot | EXTEND | Regenerate after source changes. Task 2. |
| Instruction wording and synchronization | `.bkit/instructions.md` | `rg -n 'bkit-debug\|REPRODUCE_ATTEMPT'`; debug clause read | Existing shared wording and tooling | EXTEND | Sync source-owned clauses. Task 3. |
| Instruction checks | `.bkit/core/engine/tools/instructions.test.ts` | Existing debug instruction coverage read | Existing instruction / clause checks | EXTEND | Assert the route contract; do not test a regenerated baseline as red. Task 3. |
| Workflow catalog | `.bkit/core/.bkit/workflows.md` | Index docs and debug rows opened | Existing source catalog | EXTEND | Update the source catalog with the route change. Task 3. |
| Distribution and installed mirrors | `dist/cli.js`, `.bkit/workflows.md` | Opened generated entry / installed catalog; `package.json` scripts | Existing build and upgrade commands | EXTEND | Rebuild the entire affected generated distribution and host mirrors from sources. Task 4. |

## Architecture & Component Changes

Keep verdict policy in the summary command and routing in the canonical workflow source. No new module, package, service or scheduled task is introduced.

**Ledger rows:** `980-ordinary-reproduction-proof-split`, `980-default-reproduction-mode`, `980-change-successful-fix-routing`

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

### Tests, catalogs and generated output

#### [MODIFY] Existing test files named in Derived Test Matrix

- **Existence Check:** each target was located and its relevant harness opened.
- Add focused module tests and the rendered-route check. The build-current check carries this behavior into an already-built coordinated engine router when necessary.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`, `.bkit/instructions.md`

- **Existence Check:** source catalog and instruction clause opened.
- Keep routing and matching index rows aligned with the workflow change; use the instruction generator for owned regions.

#### [MODIFY] `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`, `dist/cli.js`, `.bkit/workflows.md`

- **Existence Check:** generated artifacts opened.
- Rebuild affected `dist/` files and re-render all installed host mirrors through build / upgrade. The listed entrypoints represent generated trees, not permission to hand-edit mirrors.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None — extend the existing summary and workflow in place. No existing file is superseded.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` | Task 3 updates the debug catalog / index with truthful verdicts. |
| `.bkit/instructions.md` | Task 3 synchronizes shared instruction wording after source edits. |
| `.bkit/workflows.md` and all installed host catalogs / workflow mirrors | Task 4 regenerates from canonical sources through upgrade; no direct mirror edits. |

No new document kind or scheduled task is introduced; `.agents/docs.md` already indexes these topic homes. Ledger rows are written during planning and are not runbook work.

## Rollback Strategy

Code-only — `git revert` is sufficient. Revert the engine, workflow source, catalogs and their generated output together. Rebuild and upgrade the reverted source so consumers do not receive a route that disagrees with the summary. No database or remote migration is involved.

## Agent Execution Runbook

Build Group 1. Each group stays within 5 tasks / 25 `TEST FIRST` entries; each task stays within 10 entries in 3 test files. One PR for all tasks is fine. No commit arrangement or merge method is a gate.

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

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Report a passing test round that ran no test
  - **READ:** `reportFailures` in `.bkit/core/engine/commands/workflow/tests.ts`: it already reads the JUnit reports of a run; count the tests from the same files.
  - **READ:** `docs/testing.md`: use Unit tests for both modules.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: on exit 0, record the number of tests in the reports as `testsRun` on the `debug-run-tests` row, and leave the field out when there is no report. The verdict of `tests run` stays as it is, because a build gate may rightly select no test.
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: when `workflow === "debug"` and the latest passing `debug-run-tests` row has `testsRun: 0`, add the concern that no test ran. The rules of Task 1 for a missing fix or reproduction keep their own reasons and next step.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: name `testsRun` where the fields of a test row are described, and the `CONCERNS` case in the debug section.
  - **UPDATE:** `docs/failures.jsonl`: close key `debug-pass-with-no-tests-run`.
  - **UPDATE:** `dist/cli.js`: rebuild it, and re-render the installed copies as in Task 4.
  - **DEPENDS ON:** 1, 4.
  - **DONE WHEN:** a debug run with a fix and a test command that selects no test ends `CONCERNS` and says so, a run with at least one test keeps its verdict, and `bkit check` reports zero drift.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a passing run records how many tests its reports hold` fails on the missing `testsRun`
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `debug with a fix and a passing round that ran no test ends CONCERNS` fails on returning `PASS`

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

### Dropped

Each item below was split to v6.5 by the owner, 2026-12-18; needs #927.

- Task 5 (Group 2): Prepare the pre-fix snapshot and verify the named ordinary regression assertion
- Task 6 (Group 2): Bind ordinary reproduction completion and resume to engine-owned proof
- Task 7 (Group 2): Carry the proof contract through the reproduction prompt, workflow and catalogs
- Task 8 (Group 2): Document and regenerate the complete proof / verdict delivery
- Success Criterion 1 (engine runs the named regression test on the pre-fix code before accepting an ordinary `Reproduced: YES`); old criteria 2-5 are now 1-4
- The 16 Derived Test Matrix rows mapped to Tasks 5-7
- The engine-proof entries in Process Sketch (2 lines), Concrete Example (the proof step), Edge Cases (7 rows), Breaking Changes (4 rows and the `Assertions:` header note), Open Questions (2 assumptions), Alternative Approaches (4 rows), Suggested Scope Expansion (3 rows), Security & Privacy, Data Schema Changes, Reuse Inventory (16 rows), Architecture § Ordinary reproduction proof, Documentation Updates (6 rows) and Manual Verification (the proof step)

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every file is an extension of its Reuse Inventory candidate.
- [ ] **Extensions landed:** each inventory change lands in its named artifact.
- [ ] **No gate weakened:** unresolved-failure precedence and successful-fix routing remain enforced.
- [ ] **Red before code:** each planned behavior test was recorded red before its task's implementation. Existing successful-fix and routing invariants remain passing regression checks.
- [ ] **Tests unchanged:** planned test assertions match recorded red evidence.
- [ ] **Unproven tests:** only an owner-authored exception can clear missing red proof; this plan authors none.
- [ ] **Gate 2 — Verified:** the runbook completion conditions are checked in the codebase.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row is in its owning task's completion conditions.
- [ ] **Sweep existing tests:** affected existing summary, routing and render tests pass.
- [ ] **Sweep new tests:** every named planned test exists and passes.
- [ ] **Verify observability:** each new verdict states its reason in the summary.
- [ ] **Update documentation:** each listed canonical topic and generated mirror matches the delivery.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** each Documentation Updates row is complete.
- [ ] **Docs index accurate:** existing topic / workflow / prompt index rows remain accurate.
- [ ] **Gate 3 — Verified:** these advisory checks agree with runbook completion evidence.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `node dist/cli.js check` pass in the build phase's normal gate; this planning run executes no test suite.
- [ ] **Test Synchronization:** update existing summary, workflow-shape, instruction and renderer suites together, including coordinated already-fixed summary handling and summary failure precedence.
- [ ] **Build Configuration:** `tsconfig.json` excludes `**/*.test.ts`, which also covers `*.integration.test.ts`; tests and fixtures remain outside production output.
- [ ] **Unit:** run named `summary.test.ts`, `workflow-shape.test.ts` and `instructions.test.ts` through the declared file runner in their task phase; assert the changed verdicts and route.
- [ ] **Integration:** run named `render/trackers.test.ts`; verify the actual rendered Step 3 route.
- [ ] **Generated output:** build, instruction sync, provider render checks, `pnpm bkit:check:dist`, upgrade and `node dist/cli.js check` show no drift. A snapshot update alone is never red-first behavior evidence.
- [ ] **Input alignment requirement:** `.bkit/core/.bkit/workflows.md`, `.bkit/instructions.md`, `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`, `dist/`, and installed mirrors (`bkit upgrade`) stay aligned with zero `bkit check` drift.
- [ ] **Migrations:** None — the change has no database or remote migration.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** automated checks have actual command output and assert the matrix outcomes. These checks advise the build; the task completion conditions carry required work.

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks no merge or plan approval. These checks are not Gate 1 human confirmation.

- [ ] **Step 1:** Feed a local `Reproduced: NO` history and a no-fix, no-reproduce, no-CI history into the built debug summary. Inspect explicit `CONCERNS` and the `[repro]` next step; no result says the bug was fixed.
- [ ] **Step 2:** Feed a `Reproduced: YES` history followed by green tests without a fix into the built debug summary and workflow route. Inspect FAIL, handover and absence of an owner question. Then add a successful fix history and verify the existing successful route / shipping recommendation, subject to unresolved failures.
