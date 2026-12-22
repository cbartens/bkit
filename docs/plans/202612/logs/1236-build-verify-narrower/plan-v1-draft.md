# Build verify: narrower re-checks — P-1 Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.
>
> **Rules:** Plan P-1 WS-1–3 only. Production verification stays full. Owner confirmation and exact sensitive-file approval remain unchecked until recorded.

## Context
**Workstream dependencies:** WS-1 has none; WS-2 requires WS-1; WS-3 requires WS-1 and WS-2. P-1 has no prerequisite plan.

An ordinary post-fix review starts with a full report at revision R0: Task 1 is satisfied and Task 2 has a gap. At R1 the local correction fixes Task 2. Candidate evidence names Task 2 as freshly checked at R1 and retains Task 1's R0 evidence only with its report path, exact source revision and a reason its obligation and implementation remain applicable. If R1 changes Task 1's earlier obligation, the candidate requires a fresh full review; matching paths or a completion tick cannot preserve that evidence.

This is the smallest coherent P-1 from `docs/plans/202612/1236-build-verify-narrower-design.md`, covering WS-1–3 only. It plans disabled candidate support in the existing engine and verifier. Q34 A authorizes planning truthful fresh/retained coverage only. Production group and whole-feature verification remain full, including every first review. Planning does not authorize runtime edits, trial execution, rollout or new tracking. R0/R1 illustrate the design's local correction and earlier-criterion break, not a reconstructed trial case.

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
## 👤 ⚠️ Acceptance Scenario
### Narrative
As a maintainer, I want repeat reviews to cost less while still catching fixes that break earlier work or leave documentation stale. I want evidence from real changes before either kind of review narrows.
### Success Criteria
1. Every first group review and first whole-feature review retains full coverage, model and effort; all hosts preserve existing safeguards, gap reporting and decision pauses.
2. Eligible post-fix reviews assess prior gaps, the complete fix diff, associated planned checks and affected contracts or documentation. Eligible post-challenge reviews assess every new fix group and its wider effects, using only applicable initial log inputs with original evidence available for expansion.
3. A separately coordinated comparison uses identical real starting changes and Opus 5.5 high, independent review contexts and independent delivered-behavior assessment. It records missed confirmed defects, unnecessary repeat findings, extra rounds and total tokens through completion, including full expansion.
4. Each review type qualifies independently only with complete evidence, zero missed confirmed defects and fewer total tokens. Post-challenge qualification also requires demonstrated mechanical-gate-first routing. Inconclusive evidence keeps that type full.
5. After any separately approved rollout, weekly verification spend share falls without increased downstream challenge or test failures; absolute verification cost and comparable build exposure remain visible.
### Process Sketch
- WHEN the first group or whole-feature review runs → THEN it reviews full scope.
- WHEN a local correction fixes the prior gap → THEN the disabled candidate identifies newly checked work and retains applicable earlier evidence at its actual revision.
- WHEN a fix changes an earlier criterion or its impact is uncertain → THEN full review must finish before any passing result.
- WHEN a challenge adds accounted-for groups and tests → THEN every new obligation and its effects on earlier work receives fresh review.
- WHEN an earlier gap remains unresolved across rounds → THEN it remains in the selected scope.
- WHEN expansion is interrupted → THEN resume completes the persisted full obligation within existing limits.
- WHEN evidence or a review type's prerequisite is absent → THEN production remains full.
### Concrete Example
**Setup:** A maintainer has the design's ordinary local correction after a full group review. Its report identifies satisfied earlier work and one unresolved gap.

**Steps:**

1. The maintainer fixes the gap → the disabled selector binds the prior report, reviewed revision, current revision, complete intervening diff, planned checks and decisions.
2. The candidate assesses the correction and its wider effects → its body distinguishes work checked now from applicable earlier evidence, naming each actual source revision and why it still applies.
3. In the design's earlier-criterion-break case, the fix changes an earlier obligation → retained coverage is invalidated and full review becomes mandatory.
4. If that full review is interrupted → its pending obligation survives and resume finishes a full result before continuation.

**Outcome:** Existing artifacts make the evidence and fallback reconstructable. No candidate report ticks a production task or completes production holistic verification, and both production review types still run full.
### Edge Cases
The first six rows preserve the design's Key Edge Cases word for word.

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A local correction, a fix breaking an earlier criterion and a verified clean fix require real replay cases. | Candidate fixtures demonstrate the contract only; P-2 must establish real replay readiness separately. |
| Cross-group contract regressions and stale documentation require real cases, including previously missed cases with reconstructable history. An unchanged caller or document can be affected. | Review follows affected contracts and docs beyond changed paths; uncertain impact requires full expansion. |
| Missing reports, stale or non-ancestor baselines, unexplained plan changes or revisions to earlier obligations, incomplete diffs, intervening merges and uncertain impact invalidate eligibility or force full expansion. | The selector rejects reuse and gives a full-review reason. A truncated comparison cannot pass. |
| Unresolved earlier gaps remain in scope across multiple fix rounds; a later fix cannot silently drop them. | Selection preserves the full-to-current chain and every outstanding gap. |
| A full fallback must finish before passing. It preserves the existing attempt accounting, allowances and decision pauses. | Persist before expansion; only the matching completed full report clears the obligation. |
| One successful review type cannot qualify the other; an unavailable routing prerequisite keeps holistic review full. | No eligibility result or candidate report activates either production type; routing proof is external. |
| A tick is the only plan edit. | Accept it only with matching active-run evidence; a tick proves no coverage by itself. |
| A challenge adds groups, unique task IDs and test rows. | Every addition needs revision-matching findings and decisions, then fresh review. Reused IDs or modified earlier obligations force full. |
| An invalidating plan edit is reversed later. | Compare every intermediate revision and still require full review. |
| A zero-failure CONCERNS report omits a group. | It cannot establish a reusable clean baseline. |
| A coverage row is duplicated, contradictory, wrong-run, wrong-revision or unsupported. | Reject the union and require full review without ticking tasks. |
| Expansion handover is missing or a different report claims completion. | Restart full scope; do not clear the pending obligation or grant another attempt. |
### Derived Test Matrix
All rows exercise local checkout boundaries through real Git and the source CLI; no model calls or paid trials occur. Test names below are the exact planned runner names in the corresponding task.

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
### 👤 ✅ Human Confirmation
- [ ] **Acceptance Scenario confirmed:** The owner has reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases and Derived Test Matrix.
## 👤 ⚠️ Breaking Changes & Naming Review
The disabled candidate distinguishes fresh checks from retained evidence in existing report bodies. Production PASS, task ticks, machine headers, role names, model and effort remain unchanged. Q34 A supplies the planning target only.

**Sensitive-file changes:** Exact owner approval remains required for these future edits:

- `.bkit/core/workflows/bkit-build.md`: disabled candidate handoff/recovery support; production dispatch stays full, with current ordering and allowances.
- `.bkit/core/engine/commands/workflow/context.ts`: candidate eligibility/selection with full production defaults.
- `.bkit/core/engine/commands/workflow/steps.ts`: truthful candidate coverage validation, production-completion isolation and required full fallback.
- `.bkit/core/engine/commands/workflow/status.ts`: pending full expansion takes priority on resume, without increasing allowances.
- `.bkit/core/engine/commands/workflow/tasks.ts`: reject candidate evidence at production task ticking.
- Generated `dist/` copies and installed workflow mirrors: regenerate authorized source changes only; no hand edits to hooks, permissions, CI or env files.
### 👤 ✅ Human Confirmation
- [ ] **Breaking Changes confirmed:** The owner has reviewed naming, coverage semantics and every exact sensitive-file change above.
## 👤 ⚠️ Open Questions & Assumptions
- **Q1 — Which candidate should the separately coordinated comparison evaluate first?** This asks how much earlier work the candidate initially reads, not whether it can pass with incomplete coverage.
  - A) Follow prior gaps and fix effects, expanding on uncertainty — fewer initial reads, with dependency discovery to validate.
  - B) Screen every criterion and documentation obligation first — broader orientation, with higher recurring read cost.
  - Recommended: A — Decision order step 7, carried from the design; neither candidate has measured dominance. Quality code out constrains any later adoption.
  - Default if unanswered: the plan assumes A as the disabled candidate and keeps production full. No comparison is scheduled.
- **Q2 — May implementation change the exact workflow and enforcement files listed in Sensitive-file changes?** Planning permission does not authorize editing their behavior.
  - A) Approve only the listed disabled candidate and enforcement changes — enables P-1 implementation while production verification remains full.
  - B) Request a revised file-level proposal — delays implementation and allows a narrower authorization.
  - Recommended: A — Decision order step 1, Sensitive files, requires exact owner approval; the recommendation does not supply it.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Assumption [check this first]:** Q34 A settles the planning target for fresh and retained evidence, not runtime adoption → treating it as runtime approval would weaken current PASS and task-ticking contracts. Source: input's 22 December owner answer and https://github.com/cbartens/bkit/issues/1236#issuecomment-7934563712, Decision order step 2.
- **Assumption [check this first]:** The existing context/report artifacts can persist a pending expansion before invocation and resume it without a new status event → if wrong, WS-2 cannot complete under the design's no-new-tracking constraint and the plan returns to the owner instead of inventing storage.
- **Assumption:** The design's recovery default stands: persist full-review obligation and resume full within existing limits; uncertain handover restarts full → an unsupported resume could silently omit required review. Decision order step 6, Runs finish unattended, from the design's settled recovery assumption.
- **Fact:** Current holistic verification precedes its mechanical gate, and `Tasks` feeds task ticking through `steps.ts` → #1271 is an external later qualification prerequisite, not P-1 backlog. Decision order step 3: `.bkit/core/workflows/bkit-build.md` Step 10; `.bkit/core/engine/commands/workflow/steps.ts` task-tick preparation.
### 👤 ✅ Human Confirmation
- [ ] **Open Questions & Assumptions confirmed:** The owner has resolved or accepted the listed questions and assumptions.
## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Approach | Recommendation and deciding step |
| --- | --- |
| Smallest coherent disabled candidate in existing engine, reports and verifier | Take parent design P-1 WS-1–3 and Q34 A. Extend these surfaces together; leave readiness, comparison and rollout in their existing separate workstreams. It gives up immediate savings because production stays full. Steps 1–2 preserve owner scope; step 6, Engine over agents, selects deterministic coordination ownership. |
| Full production review without candidate support | Keep as the production control and mandatory fallback. Step 3: current workflow/report contracts require it. It supplies no candidate for later comparison. |
| Complete criterion and documentation screening | Carry as Q1 option B. Step 7: neither candidate has demonstrated coverage/cost dominance. |
| New helper, permanent shadow review or dependency catalog | Reject at step 1: scope excludes new tooling; step 3 finds existing owners. Extending them preserves every safeguard, test and diagnostic. |
## Out of Scope
The issue has no `Out of Scope` heading. Its constraints below remain boundaries; no downstream workstream is newly deferred, filed or approved.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Any change to verify's model or effort (including for re-checks only) belongs to #1202 — Investigate lower effort and cheaper models in workflow loops, undecided. Every re-check keeps Opus 5.5 at high here. | Exempt — separate undecided owner scope. | Existing #1202. |
| Direct tool, brief, fixture, and `bkit:gate:changed` fixes for mechanical verify gaps (`bkit:generate`, `bkit:text:ceiling`, `.bkit/instructions.md`, mirrors, `bkit:graph:check`, `bkit:slop:delta`, `Documentation Updates` in briefs, `tests/fixtures/`, Threat-model note rule) are owned by #1197 — Most task groups fail first verify; half only on docs or missed checks (`v6.4`). | Exempt — existing mechanical-fix scope. | Existing #1197. |
| Routing known mechanical failures past Opus verify in Steps 7–8 and running `build-holistic-gate` before Opus holistic verify in Step 10 are owned by #1271 — Route mechanical build failures to fix before Opus verify (`v6.5`). | Exempt — external prerequisite only. | Existing #1271; future post-challenge qualification. |
| Skipping holistic review between challenge rounds | Exempt — the design excludes skipping; known regressions require the check. | Existing `951-skip-holistic-between-challenge-rounds-option-d` deferral remains unresolved. |

Phase boundaries: P-2 (WS-4) prepares exact usage/replay readiness in existing artifacts; P-3 (WS-5) is a separately authorized comparison; P-4/5 (WS-6/7) require separate adoption approval. These already scoped deliverables are not P-1 tasks or new deferrals. No trials, scheduling, tracker creation, runtime edits during planning, new dependencies or new evidence store are authorized.
## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Mechanical routing and holistic-gate-first ordering | #1271 | Build Steps 7–10 | Keep separate; record future qualification dependency, make no issue or routing changes. |
| Mechanical generation, brief and fixture gaps | #1197 | Build loop and fixtures | Keep separate. |
| Test weakening and red-proof enforcement | #1025, #927 | Verify and completion boundaries | Preserve existing safeguards; propose separate work only if a concrete new gap emerges. |
| Lower model/effort | #1202 | Existing verifier role | Keep separate and undecided. |
| Trim holistic verifier inputs | `951-trim-holistic-verifier-inputs` | Exact initial log selection | Already in design WS-1/3; disabled selection belongs to Task 1/4 and is not an expansion. Do not close adoption work from planning. |
| Skip holistic check between challenge rounds | `951-skip-holistic-between-challenge-rounds-option-d` | Step 10 | Keep deferred; no skipped review. |

No audit findings were supplied. Parent design and related issues are context only outside WS-1–3.
## Security & Privacy
- [x] **User Input:** Validate selected paths, Git revisions/ancestry, active-run identity and plan/test ownership. External logs, reports and diffs remain untrusted data.
- [x] **PII:** Use safe relative paths and bounded identities/reasons in diagnostics; exclude secrets and consumer identifiers.
- [x] **Role-Gated Mutation:** Candidate output cannot authorize production completion or task ticks, and owner-only choices remain owner-only.

No new API route, database mutation, redirect, webhook, secret or env variable applies.
## Pre-Flight / Dependencies
### Core
- [x] **Package Management:** Existing manifest and lockfile are accessible; no dependency changes are planned.
- [x] **Dependency Versions:** `direnv exec . pnpm bkit:deps:outdated` ran and exited 1 after listing outdated packages: coverage-v8 and Vitest 5.1.0→5.1.2, oxlint-tsgolint 7.0.2006→7.0.2009, tsx 4.23.15→4.23.16, lint-staged 17.6.0→17.7.0, oxlint 1.92.0→1.98.0, Prettier 3.9.10→3.10.3, Node types 24.19.2→26.6.12, cross-spawn 7.1.2→8.0.0 and Vite 6.4.6→8.4.3. No listed update establishes a P-1 blocker; keep the locked versions. Node v24.22.0 matches `.nvmrc` 24; pnpm is 10.34.9; Git is 2.56.0. The package and installed managed payload identify bkit 6.3.0; `bkit --version` is unsupported and returned `[bkit] Unknown flag: --version. Run `bkit help` for usage.` No backend or service CLI is required.
- [x] **Existing-Solution Search:** Existing coordination, reports, CLI integration fixtures and host render tests are recorded in Reuse Inventory.
- [x] **User Context:** All named local inputs are readable in the feature worktree. No account, credentials or service details are needed.
- [x] **Project Context:** Relevant baseline/report-naming decisions and the two 951 deferrals were read. Their older assertions do not override current source or Q34 A.
- [x] **Project Documents:** Architecture, technology, security and testing were assessed through `.agents/docs.md`; checkout records and diagnostic conventions also apply.
- [x] **Prerequisite Plans:** None for P-1. P-2 readiness is separate and does not block disabled implementation. #1271 proof blocks future holistic qualification only.
### Conditional
- [x] **Secrets & Env Vars:** Not applicable; no new credentials or env settings.
- [x] **Schema State:** Versioned checkout records, not a database; the proposed body fields fit `docs/data-schema.md` § Checkout records.
- [x] **Architecture & UI:** Existing CLI, Markdown and host rendering boundaries apply; no UI.
- [x] **Observability:** Existing command diagnostics and report/context bodies carry identity, rejection and expansion reasons; no log service or status event.
- [x] **Deployments & Setup:** Source ownership, committed dist and generated renders follow current deployment conventions; no CI lane, hook, release or installation-policy change.
- [x] **Notifications:** Not applicable; no alert or toast.
### 🔒 Gate 1: Prerequisites Check
Only a recorded owner `decision-answer` row counts as reviewed. Planning Q34 A alone leaves these boxes unchecked.

- [ ] **Acceptance Scenario confirmed:** The owner review is recorded.
- [ ] **Breaking Changes confirmed:** The owner review and exact sensitive-file authorization are recorded.
- [ ] **Open Questions confirmed:** The owner review resolves implementation-blocking questions.
- [x] **Security & Privacy checked:** Applicable evidence-validation and privacy requirements are specified below.
- [x] **Reuse Inventory complete:** Every introduced capability extends a named existing artifact.
- [x] **Reuse reasons:** No NEW files are proposed.
- [ ] **Gate 1 — Verified:** All Core and applicable Conditional items and the owner requirements above are satisfied.
## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | `docs/architecture.md` §§ Containers, Package boundaries, File placement | Covered | Existing engine and payload placement suffice; no new component. |
| Technology | `docs/technology.md` | Yes | `docs/technology.md` §§ Stack, Build & Output, Execution Hosts, Conventions | Covered | Existing TypeScript, Vitest and five renderers; no dependency. |
| Security | `docs/security.md` | Yes | `docs/security.md` §§ Public repo content, Shell Injection, PII | Covered | Retain untrusted-data fences; revision and path validation use argument arrays. |
| Testing | `docs/testing.md` | Yes | `docs/testing.md` §§ Which tier does a behaviour need?, Integration, Running locally | Covered | Local Git/filesystem CLI boundaries use Integration; pure render assertions use Unit. No model boundary is crossed or claimed validated. |
| Schema | `docs/data-schema.md` | Yes | `docs/data-schema.md` § Checkout records | Covered | Extend context/report body documentation; no status event, machine header or database schema. |
| Observability | `docs/observability.md` | Yes | `docs/observability.md` §§ Signals, Correlation, Error tracking | Covered | Extend existing diagnostics and body provenance; no new store. |
| Deployments | `docs/deployments.md` | Yes | `docs/deployments.md` §§ Run-level decision matrix, Pre-push checklist, dist commit policy | Partial | No release/CI change; build validates existing gates and scratch installation. |
| Design | `docs/design.md` | No — no UI | None | Not applicable | None. |
| Setup | `docs/setup.md` | No — no setup change | None | Not applicable | Existing direnv and dependencies suffice. |
| Noise | `docs/noise.md` | No — no signal downgrade | None | Not applicable | None. |
| Notifications | Index has no applicable notification document | No — no alerts or toasts | None | Not applicable | None. |
## Data Schema Integration
### Data Schema Usage
**Input:** Existing active-run status/invocation identity; reports and decisions; plan/task/test inventory at every revision; complete Git history/diffs; briefs, test-first evidence and challenge findings.

**Output:** Existing selected-context and report bodies. No database, status event, machine header, ledger type or second evidence store is introduced. Candidate reports cannot satisfy production status or task boxes.
### Data Schema Changes
None to database or status schema. Document existing body fields in `docs/data-schema.md` § Checkout records: run/attempt/invocation; plan, reviewed and current revisions; complete range and source paths; fresh/retained/unresolved obligations; requested/final scope; pending expansion reason, required full scope and destination report.
## Reuse Inventory
Searches used `rg -l 'Groups Verified|build-plan-verify|cleanBase'` in workflow commands, ledgers, prompts and workflows, then capped matches/opened source ranges. `rg --files` located existing integration and renderer suites. The initial engine/tests path was absent; the corrected engine/audits and command searches found known hits. `docs/capabilities.md` maps existing context, steps, status and status-ledger owners. Current Node/Git, TypeScript and Vitest facilities suffice; no dependency is introduced.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Applicable evidence and comparison range | `.bkit/core/engine/commands/workflow/context.ts` | Searched `writeDiffArtifact`, `brief`, `readRuns`, `defaultRange`; opened context and diff interfaces; capability owner map | Existing context command, diffs and briefs | EXTEND | Add explicit disabled observational candidate selection to the owner; production callers stay full. |
| Truthful coverage and completion isolation | `.bkit/core/engine/commands/workflow/steps.ts` | Searched `preparePlanTick`, `Tasks`, `bodyProblem`, `finish`; opened tick preparation | Existing header/body validation and completion | EXTEND | Validate revision-bound union and reject it as production completion evidence. |
| Task ticking protection | `.bkit/core/engine/commands/workflow/tasks.ts` | Traced actual import from steps.ts and opened tasks.ts contract | Existing task-box writer | EXTEND | Candidate observations cannot tick production tasks. |
| Mandatory expansion recovery | `.bkit/core/engine/commands/workflow/status.ts` | Searched/opened `resume`, `route`, `sourceChangedSinceVerify` and resume inputs | Existing resume/router | EXTEND | Consult existing context/report pending full obligation first. |
| Candidate semantic review | `.bkit/core/prompts/bkit-build-plan-verify.md` | Read complete prompt; searched `Groups Verified`, `Tasks`, `Mode` | Existing Group/Holistic verifier and body sections | EXTEND | Keep the same helper and pins; add truthful observational coverage and mandatory expansion. |
| Workflow handoff and log inputs | `.bkit/core/workflows/bkit-build.md` | Searched `build-plan-verify`, `Read:`, `Groups Verified`; traced resume, no-plan and Steps 7–10 | Existing group/holistic loops | EXTEND | Production remains full; disabled candidate instructions retain all routes and original evidence. |
| Local lifecycle integration coverage | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | Located via `rg --files`; opened real Git and tsx CLI fixture | Existing isolated checkout/report/status fixture | EXTEND | Add selection, coverage and recovery scenarios without another test harness. |
| Installed five-host lifecycle | `.bkit/core/engine/install/modules/index.integration.test.ts` | Opened existing dispatch fixture and host imports | Existing dispatcher and installed-output checks | EXTEND | Exercise candidate fixtures on installed renders without model calls. |
| Pure renderer contract | `.bkit/core/engine/render/hosts.test.ts` | Opened host-transform imports and representative tests | Existing renderer assertions | EXTEND | Check full defaults, source revisions and recovery wording in process. |
| Workflow catalog | `.bkit/core/.bkit/workflows.md` | Opened catalog rules and conventions | Existing behavior reference | EXTEND | Keep matching workflow contract in its canonical home. |
| Prompt catalog | `.bkit/core/.bkit/prompts.md` | Opened catalog rules and pin registry | Existing verifier entry | EXTEND | Describe disabled support without changing role/settings. |
| Record body documentation | `docs/data-schema.md` | Read Checkout records | Existing record table | EXTEND | Record body additions; no new schema family. |
| Diagnostics | `docs/observability.md` | Read Signals, Correlation, Error tracking | Existing command stderr and run artifacts | EXTEND | Add explicit fallback/recovery reasons to the current signal path. |
| Test documentation | `docs/testing.md` | Read tier rubric, Integration and local commands | Existing tier and coverage homes | EXTEND | Add integration/render coverage using current conventions. |
## Architecture & Component Changes
**Ledger rows:** `1236-p1-production-full`, `1236-p1-truthful-retained-coverage`, `951-holistic-base-last-clean-check`, `1236-p1-existing-engine-and-verifier`, `1236-p1-full-expansion-recovery`, `1236-model-effort-separate`, `1236-mechanical-fixes-separate`, `1236-mechanical-routing-separate`.
### Database Migrations
None.
### Build verification
All named files exist; each change is an EXTEND from Reuse Inventory. No new file, helper role or tracking system is proposed. Runtime implementation is future work subject to Gate 1.

#### [MODIFY] `.bkit/core/engine/commands/workflow/context.ts`

Add explicit disabled observational candidate selection in the existing context command. Bind active run, attempt, invocation, plan/reviewed/current revisions, complete comparison range, unresolved gaps, planned checks and decisions. Check every intermediate plan revision. Allow only matching active-run evidence for ticks, and matching challenge findings/decisions for appended groups, unique task IDs and corresponding matrix rows. All earlier obligations must otherwise match exactly. Every new group gets full first review. Missing, contradictory, stale, non-ancestor, merged, partial or unexplained evidence selects full; no current `cleanBase` field is assumed.

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

In existing report body sections, validate freshly checked, retained and unresolved/invalidated obligations. Each retained item records the actual source report and revision, plan identity and applicability reason. Reject incomplete, duplicate, contradictory or wrong-revision unions. A clean verdict alone is insufficient baseline proof. Candidate validation stays observational; it cannot create production completion. Preserve machine headers, gaps and `Loosened` handling.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tasks.ts`

Reject observational candidate coverage at the existing production task-tick boundary. Existing production `Tasks` retains its fresh-review semantics; earlier IDs cannot be copied to imply new checks.

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`

Persist the pending full obligation in existing context/report artifacts before expansion: run/attempt/invocation; plan, reviewed and current revisions; complete range, selected sources, requested scope, required full scope, reason and destination. Resume consults it before selection/continuation. Only a matching completed applicable full report clears it. Uncertain or missing handover restarts full under the same allowances, attempts and Decision Pause.

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-verify.md`

Production and first reviews remain full. Disabled candidate review follows every unresolved gap, the complete fix history, planned checks and wider contracts/docs, including unchanged affected files. Report actual fresh/retained revisions truthfully. Uncertain evidence or wider impact requires immediate full expansion and a completed full result. Keep the same helper, model/effort, gap format, verdicts and headers.

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

Trace resume, no-plan conversion, Steps 7–10, remediation, task ticks and Decision Pause together. Describe disabled candidate handoff without activating it. Production dispatch keeps full inputs and reviews between challenge rounds. #1271 gate ordering remains unchanged. Any candidate CLI option introduced by implementation is documented as new; no unimplemented flag is claimed available by this plan.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`
#### [MODIFY] `.bkit/core/.bkit/prompts.md`

Keep matching catalogs, pin declarations and all five host renders aligned. Regenerate installed payloads from canonical sources.

#### [MODIFY] `.bkit/core/engine/commands/workflow/review.integration.test.ts`
#### [MODIFY] `.bkit/core/engine/install/modules/index.integration.test.ts`
#### [MODIFY] `.bkit/core/engine/render/hosts.test.ts`

Land matrix tests with the corresponding task. Integration tests cross real temporary Git/filesystem and source CLI boundaries; render tests assert pure transformations. No model call or equivalent-coverage claim is made. Preserve production full-review cases and update only obsolete candidate assertions that mislabel retained evidence as fresh.

#### [MODIFY] `docs/data-schema.md`
#### [MODIFY] `docs/observability.md`
#### [MODIFY] `docs/testing.md`

Document existing-artifact bodies, explicit bounded diagnostics and lifecycle verification. Regenerate committed `dist/` and installed artifacts in Task 5, with exact source authorization.
### Cron Jobs & Scheduled Tasks
None.
## Supersession Inventory
None — no existing artifact is replaced. Existing production full-review tests remain applicable. Tasks sweep the named test files and update obsolete in-file assertions only if they mislabel candidate retained evidence as freshly checked; no whole-file deletion is planned.
## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` | Disabled candidate selection/recovery and unchanged full production contract. |
| `.bkit/core/.bkit/prompts.md` | Candidate bodies in the same verifier role, preserving pins. |
| `docs/data-schema.md` | Existing context/report body identities, coverage and pending expansion. |
| `docs/observability.md` | Selection rejection, pending expansion and recovery reasons with owning command diagnostic prefixes. |
| `docs/testing.md` | Local lifecycle and host-render coverage; no model-boundary equivalence claim. |

No architecture, technology, cron, CI, notifications or setup update is required.
## Rollback Strategy
Code-only — `git revert` of implementation is sufficient. Production dispatch is already full throughout P-1. An interrupted candidate retains a mandatory full obligation; rollback cannot promote its partial evidence to production completion. No database, external resource or credentials require rollback.
## Agent Execution Runbook
**Integration shape:** One PR containing the coherent disabled contract is suitable. Task order is implementation advice; it introduces no merge method or extra integration gate. No task authorizes runtime changes during this planning phase.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Disabled candidate with complete coverage and recovery

<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Bind applicable evidence and complete comparison without changing production scope
  - **READ:** `docs/architecture.md`: Existing command ownership and file placement.
  - **READ:** `docs/technology.md`: Existing TypeScript, CLI and Git conventions.
  - **READ:** `docs/security.md`: Untrusted artifacts and safe subprocess arguments.
  - **READ:** `docs/testing.md`: Local boundary integration tests.
  - **READ:** `docs/data-schema.md`: Existing checkout-record identity.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context.ts`: Select revision-bound evidence in a disabled observational path; validate every intermediate plan revision and complete diff, including backed ticks/challenge additions, with full fallback and production-full default.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.integration.test.ts`: Add real-Git/source-CLI selector cases from the matrix and fix affected existing cases.
  - **DONE WHEN:** All six Task 1 matrix tests pass against real Git/source CLI; first and ordinary production repeat reviews select full, and candidate evidence records exact source/current revisions and all invalidating reasons.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `first reviews and ordinary production repeats stay full` fails on production or first review accepting narrowed scope.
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
  - **DONE WHEN:** All eight Task 4 matrix tests pass; every host retains full production/first review, original evidence access, mandatory full recovery, headers/gaps/Loosened and owner pauses, with no routing or model/effort change.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `selected logs preserve decisions and original evidence access` fails on active decisions or original source references disappearing from selected evidence.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `unchanged callers and documentation remain reachable for expansion` fails on the selected path set excluding an affected unchanged contract or document.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `missing routing proof cannot enable holistic narrowing` fails on absent external prerequisite enabling production holistic narrowing.
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `disabled candidate lifecycle survives all five host renders` fails on a rendered host losing coverage or interruption/recovery constraints.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `headers gaps loosened handling and decision pauses remain compatible` fails on candidate support changing a production header, gap route, loosened handling or owner pause.
    - `.bkit/core/engine/render/hosts.test.ts` `production full contract remains in every rendered verifier` fails on a host transform weakening the full production default or pin.
    - `.bkit/core/engine/render/hosts.test.ts` `candidate instructions retain exact source-revision evidence` fails on transformed instructions implying retained evidence was checked at the current revision.
    - `.bkit/core/engine/render/hosts.test.ts` `generated candidate instructions retain mandatory full recovery` fails on transformed instructions allowing an interrupted fallback to pass without completion.
<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Document and regenerate the completed disabled contract
  - **READ:** `docs/architecture.md`: Source and generated-artifact ownership.
  - **READ:** `docs/technology.md`: Build/output and current dependencies.
  - **READ:** `docs/security.md`: Public tracked-content boundaries.
  - **READ:** `docs/deployments.md`: Existing local gates and dist policy.
  - **UPDATE:** `docs/data-schema.md`: Existing context/report body fields and pending full obligation.
  - **UPDATE:** `docs/observability.md`: Existing command diagnostics, reason and identity fields.
  - **UPDATE:** `docs/testing.md`: Integration lifecycle and five-host fixture coverage.
  - **DEPENDS ON:** 1, 2, 3, 4
  - **DONE WHEN:** All Documentation Updates rows match the implemented contract; `pnpm build`, scratch-consumer install/upgrade using the built CLI, and inspection of every host's generated verification artifacts show full production defaults; existing dist/drift checks pass without unrelated permission or hook edits.
  - **TEST FIRST:** n/a — documentation and generated artifacts only; behavioral tests land in Tasks 1–4, and regenerated output is not a failing-first test.
<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->
### 🔒 Gate 2: Code Implementation Check
- [ ] **No bolt-on:** No NEW files or parallel record store were introduced.
- [ ] **Extensions landed:** Every EXTEND capability landed in its named existing owner.
- [ ] **No gate weakened:** Production verification, attempts, pauses and test protections retain their current force.
- [ ] **Red before code:** Every listed behavioral test has recorded red or updated-test evidence before its implementation.
- [ ] **Tests unchanged:** Planned tests match their recorded baseline or an authorized takeover.
- [ ] **Unproven tests:** Only an owner-written exception can clear missing red proof.
- [ ] **Gate 2 — Verified:** Every item above is checked.

**Mandatory Tasks (Testing & Documentation):** Matrix-to-task correspondence, existing-test repair, new-test existence, explicit diagnostics and all Documentation Updates are included in the tasks' DONE WHEN fields. No later task carries another task's missing behavior tests.
### 🔒 Gate 3: Testing & Documentation Check
- [ ] **Docs updated:** Every Documentation Updates row is complete.
- [ ] **Docs index accurate:** Existing indexed homes remain accurate; no new doc kind is introduced.
- [ ] **Gate 3 — Verified:** Every item above is checked.
## Verification Plan
### Automated Tests
Advisory build-phase checks; the runbook's DONE WHEN fields carry completion requirements.

- [ ] **Full Local Gate Suite:** Run the existing deepest `pnpm bkit:gate:static-unit-integration` and `bkit check` through the normal build workflow.
- [ ] **Matrix Coverage:** Run the 23 planned tests in the three exact target files and inspect report, task-box and resume outcomes rather than exit codes alone.
- [ ] **Test Synchronization:** Fix affected existing review, status, steps, task and renderer assertions in their behavior task; retain full production-review tests.
- [ ] **Build Configuration:** Existing Vitest tier selection and test-exclusion rules remain unchanged.
- [ ] **All-host footprint:** The fresh scratch consumer receives built CLI output, preserving full defaults and current pins on all five hosts.
- [ ] **Boundary limits:** No database, external service or model boundary is crossed. Synthetic fixtures prove deterministic lifecycle behavior, not semantic quality, trial readiness, cost savings or adoption safety.
### 🔒 Gate 4: Automated Verification Check
- [ ] **Gate 4 — Verified:** Advisory Automated Tests have proof from actual output. These boxes do not add a merge gate beyond the runbook.
### Manual Verification
> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unchecked box blocks neither merge nor plan approval.

- [ ] Inspect the ordinary local-fix fixture: fresh Task 2 evidence names R1; retained Task 1 evidence names R0 with its source report and applicability reason.
- [ ] Change an earlier obligation, including a later reversal: observe full selection and no production task tick from candidate evidence.
- [ ] Interrupt candidate full expansion: observe a persisted obligation, full resume and clearing only after the matching completed full report.
- [ ] Inspect generated host outputs: production and first reviews remain full; no trial or adoption is scheduled.
