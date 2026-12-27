# Brief: group 1 — Disabled candidate with complete coverage and recovery (tests)

Plan: Build verify: narrower re-checks — P-1 Implementation Plan

## Why and what

### Context

**Workstream dependencies:** WS-1 has none; WS-2 requires WS-1; WS-3 requires WS-1 and WS-2. P-1 has no prerequisite plan.

The existing #1237 Group 1 review provides an ordinary post-fix case. `docs/plans/202612/logs/1237-shared-findings-engine/build-plan-verify-1-1.md` accepted Task 1 and found two gaps in Tasks 2–3 at reviewed revision `94b89c28ea15cecebc1b0c7200117161ff5a5e8c`. The remediation at `eeb63d1aa174611b976a2728f51597e39ffc1c69` fixed status binding and review-command integration; `build-plan-verify-1-2.md` in that directory records the subsequent full PASS. The exact revisions come from that run's `status.jsonl` rows 86 and 99. The full intervening range contains commits `4147e0f6078d78486b4f5a3b23a73abc5059d76a` and `eeb63d1aa174611b976a2728f51597e39ffc1c69`.

For disabled candidate reporting, Task 1's parsing, confidence/evidence handling and deterministic merge evidence can remain attributed to the first report at `94b89c28ea15cecebc1b0c7200117161ff5a5e8c`: the range leaves those implementations and obligations unchanged. The plan changes only Task 1's checkbox, backed by the matching review. The same source file's `deriveFindingStatuses` does change, so its binding behavior and affected callers require fresh review at `eeb63d1aa174611b976a2728f51597e39ffc1c69`, together with both outstanding gaps and the complete diff, including docs and generated outputs. Retention is obligation-specific, not file-specific or a claim that Task 1 was checked again. If the earlier parsing obligation changes, including a later reversal, its evidence no longer establishes that obligation and full review is mandatory. This last branch is the design's earlier-criterion-break condition, not a claim that #1237 contained it. These records ground the example; they do not certify replay isolation or narrower-review quality.

This is the smallest coherent P-1 from `docs/plans/202612/1236-build-verify-narrower-design.md`, covering WS-1–3 only. It plans disabled candidate support in the existing engine and verifier. Q34 A authorizes planning truthful fresh/retained coverage only. Production group and whole-feature verification remain full, including every first review. Planning does not authorize runtime edits, trial execution, rollout or new tracking.

The parent design's five criteria below remain verbatim. P-1 prepares criteria 1–2 and the coverage/recovery prerequisite for criterion 4; criteria 3 and 5 require later separately authorized work. P-2 is the next separate readiness deliverable (WS-4), with exact usage reconciliation and real-case isolation evidence in existing artifacts or explicit blockers. It is neither implemented nor approved here.

**Plan caps:** `bkit.workflows.plan.tasks`: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 files per task. One group contains 5 tasks and 23 TEST FIRST tests.

**Related Issues:**

- #1236 — Build verify: narrower re-checks and post-challenge holistic checks (open) — https://github.com/cbartens/bkit/issues/1236
- #1108 — Subscription values (open, supplied reference) — https://github.com/cbartens/bkit/issues/1108
- #1197 — Most task groups fail first verify; half only on docs or missed checks (open, supplied reference) — https://github.com/cbartens/bkit/issues/1197
- #1202 — Investigate lower effort and cheaper models in workflow loops (open, supplied reference) — https://github.com/cbartens/bkit/issues/1202
- #1092 — Manage: Future Releases milestone (open, supplied reference) — https://github.com/cbartens/bkit/issues/1092
- #1094 — Manage (open, supplied reference) — https://github.com/cbartens/bkit/issues/1094
- #1025 — Build and debug: a fix cannot go green by weakening a test (open) — https://github.com/cbartens/bkit/issues/1025
- #993 — Pre-push hook: six review findings from the 922 and 923 builds (open) — https://github.com/cbartens/bkit/issues/993
- #927 — Build and debug: prove a passing planned test red on older code (open) — https://github.com/cbartens/bkit/issues/927
- #1298 — Challenge round 2 reviews other issues' work after a dev merge (closed) — https://github.com/cbartens/bkit/issues/1298
- #1237 — Shared findings engine and build challenge validation (883) (closed) — https://github.com/cbartens/bkit/issues/1237
- #1314 — Count a plan-only fix that cuts failures as progress; contain paths (open) — https://github.com/cbartens/bkit/issues/1314
- #1331 — Feature: Raise weekly issue throughput of managed runs (open) — https://github.com/cbartens/bkit/issues/1331
- #1271 — Route mechanical build failures to fix before Opus verify (open) — https://github.com/cbartens/bkit/issues/1271
- #1244 — Review and adapt Roblox AI code review patterns (open) — https://github.com/cbartens/bkit/issues/1244
- #1265 — Share docs-only gate rules across pre-push and shipped CI templates (open) — https://github.com/cbartens/bkit/issues/1265

States and abbreviated titles are the supplied input snapshot. Tracker references add no scope.

### Narrative

As a maintainer, I want repeat reviews to cost less while still catching fixes that break earlier work or leave documentation stale. I want evidence from real changes before either kind of review narrows.

### Success Criteria

1. Every first group review and first whole-feature review retains full coverage, model and effort; all hosts preserve existing safeguards, gap reporting and decision pauses.
2. Eligible post-fix reviews assess prior gaps, the complete fix diff, associated planned checks and affected contracts or documentation. Eligible post-challenge reviews assess every new fix group and its wider effects, using only applicable initial log inputs with original evidence available for expansion.
3. A separately coordinated comparison uses identical real starting changes and Opus 5.5 high, independent review contexts and independent delivered-behavior assessment. It records missed confirmed defects, unnecessary repeat findings, extra rounds and total tokens through completion, including full expansion.
4. Each review type qualifies independently only with complete evidence, zero missed confirmed defects and fewer total tokens. Post-challenge qualification also requires demonstrated mechanical-gate-first routing. Inconclusive evidence keeps that type full.
5. After any separately approved rollout, weekly verification spend share falls without increased downstream challenge or test failures; absolute verification cost and comparable build exposure remain visible.

### Out of Scope

The issue has no `Out of Scope` heading. Its constraints below remain boundaries; no downstream workstream is newly deferred, filed or approved.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Any change to verify's model or effort (including for re-checks only) belongs to #1202 — Investigate lower effort and cheaper models in workflow loops, undecided. Every re-check keeps Opus 5.5 at high here. | Exempt — separate undecided owner scope. | Existing #1202. |
| Direct tool, brief, fixture, and `bkit:gate:changed` fixes for mechanical verify gaps (`bkit:generate`, `bkit:text:ceiling`, `.bkit/instructions.md`, mirrors, `bkit:graph:check`, `bkit:slop:delta`, `Documentation Updates` in briefs, `tests/fixtures/`, Threat-model note rule) are owned by #1197 — Most task groups fail first verify; half only on docs or missed checks (`v6.4`). | Exempt — existing mechanical-fix scope. | Existing #1197. |
| Routing known mechanical failures past Opus verify in Steps 7–8 and running `build-holistic-gate` before Opus holistic verify in Step 10 are owned by #1271 — Route mechanical build failures to fix before Opus verify (`v6.5`). | Exempt — external prerequisite only. | Existing #1271; future post-challenge qualification. |
| Skipping holistic review between challenge rounds | Exempt — the design excludes skipping; known regressions require the check. | Existing `951-skip-holistic-between-challenge-rounds-option-d` deferral remains unresolved. |

Phase boundaries: P-2 (WS-4) prepares exact usage/replay readiness in existing artifacts; P-3 (WS-5) is a separately authorized comparison; P-4/5 (WS-6/7) require separate adoption approval. These already scoped deliverables are not P-1 tasks or new deferrals. No trials, scheduling, tracker creation, runtime edits during planning, new dependencies or new evidence store are authorized.

### Sensitive-file changes

**Sensitive-file changes:** The owner replied “Q54 A” directly in this chat and approved only the listed disabled candidate and enforcement changes for later P-1 implementation (lines 154–194 at `b6107d422636d33b5ab9a77794c46f6d23fde970`). Keep the candidate disabled. Every production group and holistic review stays full. Candidate evidence cannot tick tasks or complete production verification. Q34 A covers planning only.

## Where it fits

- Group 1: Disabled candidate with complete coverage and recovery — this group
  - TASK 1: Bind applicable evidence and complete comparison without changing production scope — open
  - TASK 2: Validate truthful coverage and prevent observational evidence from production completion — open
  - TASK 3: Make mandatory full expansion survive interruption and resume — open
  - TASK 4: Align the verifier, every consumer path and five host renders under disabled support — open
  - TASK 5: Document and regenerate the completed disabled contract — no tests to write (code step still open)

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Bind applicable evidence and complete comparison without changing production scope
  - **READ:** `docs/architecture.md`: Existing command ownership and file placement.
  - **READ:** `docs/technology.md`: Existing TypeScript, CLI and Git conventions.
  - **READ:** `docs/security.md`: Untrusted artifacts and safe subprocess arguments.
  - **READ:** `docs/testing.md`: Local boundary integration tests.
  - **READ:** `docs/data-schema.md`: Existing checkout-record identity.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context.ts`: Select revision-bound evidence only through the internal fixture path; validate every intermediate plan revision and complete diff, including backed ticks/challenge additions, with full fallback and production-full default.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.integration.test.ts`: Add real-Git/source-CLI selector cases from the matrix and fix affected existing cases.
  - **DONE WHEN:** All six Task 1 matrix tests pass against real Git/source CLI; first and ordinary production repeat reviews select full, and candidate evidence records exact source/current revisions and all invalidating reasons.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `first reviews and ordinary production repeats stay full` fails on the new disabled candidate selection omitting explicit full-scope results with run/revision identity and reasons for first reviews or production repeats; the same test asserts unchanged production scope.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `local fix retains unchanged evidence at its original revision` fails on retained evidence being relabeled with the fix revision or losing its applicability reason.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `changed earlier obligation forces full even when later reverted` fails on intermediate invalidating edits remaining eligible.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `validated challenge additions receive fresh coverage` fails on matching appended tasks/tests being omitted or treated as retained.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `tick without matching active-run evidence cannot preserve eligibility` fails on a bare checkbox being accepted as review evidence.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `missing stale nonancestor merged or partial evidence selects full` fails on incomplete or wrong-history evidence producing a narrowed selection.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Validate truthful coverage and prevent observational evidence from production completion
  - **READ:** `docs/architecture.md`: Completion and record owners.
  - **READ:** `docs/technology.md`: CLI conventions.
  - **READ:** `docs/security.md`: Trusted completion boundaries.
  - **READ:** `docs/testing.md`: Real CLI integration requirements.
  - **READ:** `docs/data-schema.md`: Existing report/status shapes.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: Validate fresh/retained/unresolved body coverage with source revisions, reject incomplete unions and keep candidate results observational.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tasks.ts`: Refuse candidate evidence at production task ticking while preserving normal full-report behavior.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.integration.test.ts`: Add coverage/consumer cases and fix affected existing cases.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** All five Task 2 matrix tests pass; an unsupported union, incomplete baseline or candidate artifact cannot tick a production task or complete holistic verification.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `complete revision-bound coverage union is observational only` fails on a valid retained union being described as freshly checked or promoted to production evidence.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `missing duplicate conflicting or wrong-revision coverage is refused` fails on unsupported coverage being accepted.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `incomplete CONCERNS baseline is not reusable` fails on zero failures masking missing group coverage.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `unresolved gaps survive multiple fix rounds` fails on a later small diff dropping an earlier unresolved gap.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `candidate report cannot tick tasks or complete production holistic verify` fails on an observational report mutating task boxes or recording production completion.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Make mandatory full expansion survive interruption and resume
  - **READ:** `docs/architecture.md`: Existing status/context coordination.
  - **READ:** `docs/technology.md`: Existing CLI/runtime conventions.
  - **READ:** `docs/security.md`: Artifact identity and trust boundaries.
  - **READ:** `docs/testing.md`: Real subprocess and checkout fixtures.
  - **READ:** `docs/observability.md`: Explicit bounded diagnostics and correlation.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context.ts`: Persist pending full obligation in existing context/report artifacts before expansion and emit identity/reason diagnostics.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.ts`: Resume pending full obligations first; clear only on matching completed full report, restart full on uncertainty and preserve accounting/Decision Pause.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: Prevent continuation while mandatory full review lacks its completed applicable result.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.integration.test.ts`: Add interruption/recovery cases and fix affected existing cases.
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** All four Task 3 matrix tests pass; on-disk pending identity survives process interruption and only the matching full result permits continuation without extra allowance.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `full obligation is durable before expansion begins` fails on expansion starting before its required full scope is persisted.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `interrupted expansion resumes full within existing allowance` fails on resume selecting narrow scope or resetting the attempt budget.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `only applicable completed full report clears pending expansion` fails on a partial or mismatched report clearing the obligation.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `uncertain handover restarts full without extra allowance` fails on missing provenance allowing narrow continuation or another allowance.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Align the verifier, every consumer path and five host renders under disabled support
  - **READ:** `docs/architecture.md`: Canonical payload and generated-host boundaries.
  - **READ:** `docs/technology.md`: Renderer and pin conventions.
  - **READ:** `docs/security.md`: Untrusted log/diff handling.
  - **READ:** `docs/testing.md`: Renderer Unit and installed-boundary Integration coverage.
  - **READ:** `docs/observability.md`: Required expansion/rejection diagnostic reasons.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-verify.md`: Full production default, disabled candidate fresh/retained evidence, wider contract/doc inspection and mandatory completed full expansion.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Align disabled support across resume, no-plan conversion, group/holistic remediation, task ticking and Decision Pause; retain full production dispatch and existing #1271 ordering.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: Matching disabled-support contract.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: Matching verifier contract with unchanged pins.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.integration.test.ts`: Log/impact, prerequisite and compatibility cases.
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: Exercise the disabled lifecycle through installed Claude, OpenCode, Codex, Cursor and Antigravity output and real CLI fixtures.
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: Pure production-default, source-revision and recovery contract assertions.
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** All eight Task 4 matrix tests pass; every host retains full production/first review, original evidence access, mandatory full recovery, headers/gaps/Loosened and owner pauses, with no routing or model/effort change. Verify the scoped instruction entries and Build snapshot under Sensitive-file changes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `selected logs preserve decisions and original evidence access` fails on active decisions or original source references disappearing from selected evidence.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `unchanged callers and documentation remain reachable for expansion` fails on the selected path set excluding an affected unchanged contract or document.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `missing routing proof cannot enable holistic narrowing` fails on the new candidate selection omitting the missing-routing-prerequisite reason and explicit full-scope result; the same test asserts that production holistic review remains full.
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `disabled candidate lifecycle survives all five host renders` fails on a rendered host losing coverage or interruption/recovery constraints.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `headers gaps loosened handling and decision pauses remain compatible` fails on the new candidate coverage body or pending-full state not being handled with the existing header, gap, loosened and owner-pause contract; the same test checks ordinary production compatibility.
    - `.bkit/core/engine/render/hosts.test.ts` `production full contract remains in every rendered verifier` fails on rendered instructions omitting the new explicit disabled-candidate isolation from production completion; the same test retains full group/holistic scope and unchanged model/effort pins. Full defaults alone are regression assertions, not the planned red trigger.
    - `.bkit/core/engine/render/hosts.test.ts` `candidate instructions retain exact source-revision evidence` fails on transformed instructions implying retained evidence was checked at the current revision.
    - `.bkit/core/engine/render/hosts.test.ts` `generated candidate instructions retain mandatory full recovery` fails on transformed instructions allowing an interrupted fallback to pass without completion.

<!-- bkit:task 4 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| first reviews and ordinary production repeats stay full | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 1 |
| local fix retains unchanged evidence at its original revision | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 1 |
| changed earlier obligation forces full even when later reverted | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 1 |
| validated challenge additions receive fresh coverage | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 1 |
| tick without matching active-run evidence cannot preserve eligibility | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 1 |
| missing stale nonancestor merged or partial evidence selects full | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 1 |
| complete revision-bound coverage union is observational only | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 2 |
| missing duplicate conflicting or wrong-revision coverage is refused | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 2 |
| incomplete CONCERNS baseline is not reusable | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 2 |
| unresolved gaps survive multiple fix rounds | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 2 |
| candidate report cannot tick tasks or complete production holistic verify | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 2 |
| full obligation is durable before expansion begins | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| interrupted expansion resumes full within existing allowance | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| only applicable completed full report clears pending expansion | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| uncertain handover restarts full without extra allowance | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| selected logs preserve decisions and original evidence access | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 4 |
| unchanged callers and documentation remain reachable for expansion | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 4 |
| missing routing proof cannot enable holistic narrowing | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 4 |
| disabled candidate lifecycle survives all five host renders | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 4 |
| headers gaps loosened handling and decision pauses remain compatible | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 4 |
| production full contract remains in every rendered verifier | Unit | `.bkit/core/engine/render/hosts.test.ts` | 4 |
| candidate instructions retain exact source-revision evidence | Unit | `.bkit/core/engine/render/hosts.test.ts` | 4 |
| generated candidate instructions retain mandatory full recovery | Unit | `.bkit/core/engine/render/hosts.test.ts` | 4 |

### Planned tests that already exist

- TASK 1 `.bkit/core/engine/commands/workflow/review.integration.test.ts` `first reviews and ordinary production repeats stay full` — exists at `.bkit/core/engine/commands/workflow/review.integration.test.ts:302`; update that test in place: add expectations, never remove or loosen one
- TASK 1 `.bkit/core/engine/commands/workflow/review.integration.test.ts` `local fix retains unchanged evidence at its original revision` — exists at `.bkit/core/engine/commands/workflow/review.integration.test.ts:321`; update that test in place: add expectations, never remove or loosen one
- TASK 1 `.bkit/core/engine/commands/workflow/review.integration.test.ts` `changed earlier obligation forces full even when later reverted` — exists at `.bkit/core/engine/commands/workflow/review.integration.test.ts:340`; update that test in place: add expectations, never remove or loosen one
- TASK 1 `.bkit/core/engine/commands/workflow/review.integration.test.ts` `validated challenge additions receive fresh coverage` — exists at `.bkit/core/engine/commands/workflow/review.integration.test.ts:357`; update that test in place: add expectations, never remove or loosen one
- TASK 1 `.bkit/core/engine/commands/workflow/review.integration.test.ts` `tick without matching active-run evidence cannot preserve eligibility` — exists at `.bkit/core/engine/commands/workflow/review.integration.test.ts:429`; update that test in place: add expectations, never remove or loosen one
- TASK 1 `.bkit/core/engine/commands/workflow/review.integration.test.ts` `missing stale nonancestor merged or partial evidence selects full` — exists at `.bkit/core/engine/commands/workflow/review.integration.test.ts:441`; update that test in place: add expectations, never remove or loosen one
- TASK 2 `.bkit/core/engine/commands/workflow/review.integration.test.ts` `complete revision-bound coverage union is observational only` — exists at `.bkit/core/engine/commands/workflow/review.integration.test.ts:476`; update that test in place: add expectations, never remove or loosen one
- TASK 2 `.bkit/core/engine/commands/workflow/review.integration.test.ts` `missing duplicate conflicting or wrong-revision coverage is refused` — exists at `.bkit/core/engine/commands/workflow/review.integration.test.ts:490`; update that test in place: add expectations, never remove or loosen one
- TASK 2 `.bkit/core/engine/commands/workflow/review.integration.test.ts` `incomplete CONCERNS baseline is not reusable` — exists at `.bkit/core/engine/commands/workflow/review.integration.test.ts:510`; update that test in place: add expectations, never remove or loosen one
- TASK 2 `.bkit/core/engine/commands/workflow/review.integration.test.ts` `unresolved gaps survive multiple fix rounds` — exists at `.bkit/core/engine/commands/workflow/review.integration.test.ts:522`; update that test in place: add expectations, never remove or loosen one
- TASK 2 `.bkit/core/engine/commands/workflow/review.integration.test.ts` `candidate report cannot tick tasks or complete production holistic verify` — exists at `.bkit/core/engine/commands/workflow/review.integration.test.ts:547`; update that test in place: add expectations, never remove or loosen one
- TASK 3 `.bkit/core/engine/commands/workflow/review.integration.test.ts` `full obligation is durable before expansion begins` — exists at `.bkit/core/engine/commands/workflow/review.integration.test.ts:595`; update that test in place: add expectations, never remove or loosen one
- TASK 3 `.bkit/core/engine/commands/workflow/review.integration.test.ts` `interrupted expansion resumes full within existing allowance` — exists at `.bkit/core/engine/commands/workflow/review.integration.test.ts:623`; update that test in place: add expectations, never remove or loosen one
- TASK 3 `.bkit/core/engine/commands/workflow/review.integration.test.ts` `only applicable completed full report clears pending expansion` — exists at `.bkit/core/engine/commands/workflow/review.integration.test.ts:653`; update that test in place: add expectations, never remove or loosen one
- TASK 3 `.bkit/core/engine/commands/workflow/review.integration.test.ts` `uncertain handover restarts full without extra allowance` — exists at `.bkit/core/engine/commands/workflow/review.integration.test.ts:701`; update that test in place: add expectations, never remove or loosen one
- TASK 4 `.bkit/core/engine/commands/workflow/review.integration.test.ts` `selected logs preserve decisions and original evidence access` — exists at `.bkit/core/engine/commands/workflow/review.integration.test.ts:731`; update that test in place: add expectations, never remove or loosen one
- TASK 4 `.bkit/core/engine/commands/workflow/review.integration.test.ts` `unchanged callers and documentation remain reachable for expansion` — exists at `.bkit/core/engine/commands/workflow/review.integration.test.ts:774`; update that test in place: add expectations, never remove or loosen one
- TASK 4 `.bkit/core/engine/commands/workflow/review.integration.test.ts` `missing routing proof cannot enable holistic narrowing` — exists at `.bkit/core/engine/commands/workflow/review.integration.test.ts:789`; update that test in place: add expectations, never remove or loosen one
- TASK 4 `.bkit/core/engine/install/modules/index.integration.test.ts` `disabled candidate lifecycle survives all five host renders` — exists at `.bkit/core/engine/install/modules/index.integration.test.ts:74`; update that test in place: add expectations, never remove or loosen one
- TASK 4 `.bkit/core/engine/commands/workflow/review.integration.test.ts` `headers gaps loosened handling and decision pauses remain compatible` — exists at `.bkit/core/engine/commands/workflow/review.integration.test.ts:807`; update that test in place: add expectations, never remove or loosen one
- TASK 4 `.bkit/core/engine/render/hosts.test.ts` `production full contract remains in every rendered verifier` — exists at `.bkit/core/engine/render/hosts.test.ts:85`; update that test in place: add expectations, never remove or loosen one
- TASK 4 `.bkit/core/engine/render/hosts.test.ts` `candidate instructions retain exact source-revision evidence` — exists at `.bkit/core/engine/render/hosts.test.ts:106`; update that test in place: add expectations, never remove or loosen one
- TASK 4 `.bkit/core/engine/render/hosts.test.ts` `generated candidate instructions retain mandatory full recovery` — exists at `.bkit/core/engine/render/hosts.test.ts:118`; update that test in place: add expectations, never remove or loosen one

## Deviations

publish=false
