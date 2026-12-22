# Honour plan-review ask settings Implementation Plan

## Context
The build already reads its plan-review setting, but the managed authority table and ship instructions impose another owner stop. This plan aligns managed builds with that setting, makes ship report and defer all unconfirmed assumed accepts without another question, and removes only the unused plan retry count. The issue's latest comment adds unconditional report-and-land behavior for local manager landing.

**Dependencies:** No prerequisite workstream or plan. Owner contract and protected-file approval remain open at Gate 1. No implementation or manager-prompt publication is authorized by this draft.

**Source:** `docs/plans/202612/logs/1335-plan-review-ignores/plan-input-1.md`. No design or canonical earlier plan exists. Invocation: `inv-2781c55357c640d81ec3de8839069211`. Caps: 5 tasks and 25 tests per group; 10 tests across 3 files per task.

**Related Issues:**

- #1335 — Plan review ignores its ask setting in managed runs and at ship (open) — https://github.com/cbartens/bkit/issues/1335
- #909 — Build ignores the plan's unticked human-confirmation boxes (closed) — https://github.com/cbartens/bkit/issues/909
- #671 — Decision Pause: per-point ask and limits; headless goes ahead (closed) — https://github.com/cbartens/bkit/issues/671
- #1153 — Who may answer each ask-the-human rule in a managed run (closed) — https://github.com/cbartens/bkit/issues/1153
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage (open) — https://github.com/cbartens/bkit/issues/260
- #1300 — A manager's answer can only be recorded as headless or owner (open) — https://github.com/cbartens/bkit/issues/1300
- #1211 — Unattended runs wait on open questions instead of failing (open) — https://github.com/cbartens/bkit/issues/1211

## 👤 ⚠️ Acceptance Scenario
### Narrative
⚠️ MISSING: no design doc, no issue Narrative and no audit report — human must provide before plan proceeds
### Success Criteria
⚠️ MISSING: no design doc, no issue Narrative and no audit report — human must provide before plan proceeds
### Process Sketch
- WHEN a managed build reaches plan review with ask enabled → THEN the worker holds and the manager relays the question to the owner.
- WHEN a managed build reaches plan review with ask disabled → THEN it records an assumed accept and continues without owner review.
- WHEN ship reaches unconfirmed assumed accepts → THEN it lists and defers each item and continues without another question.
- WHEN a manager lands locally → THEN it reports all open assumed accepts and lands without holding.
- WHEN an existing run resumes after upgrading → THEN its saved ask value still decides plan review.
- WHEN merge retries are exhausted → THEN the existing merge-specific ask and retry policy still applies.
### Concrete Example
**Setup:** The owner has a managed build with `build.plan.ask: false` and a plan without owner review, matching the issue's ship reproduction.

**Steps:**

1. The worker reaches build plan review and records `Accept (assumed)`.
2. The build continues and reports that the plan was not reviewed by the owner.
3. The owner runs ship in a session.
4. Ship lists the unreviewed plan, writes its `needs-decision` deferral and continues through the existing merge gates.

**Outcome:** There is no second owner question, and the plan remains visibly unreviewed.
### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Build run by the owner, ask true | Asks once at plan review. |
| Build run by the owner, ask false | Records the plan as not reviewed by the owner and carries on. |
| Build in a managed run, ask true | The worker holds and tells the manager. The manager asks the owner. |
| Build in a managed run, ask false | Records the plan as not reviewed by the owner and carries on. The manager only reports it. |
| Manager landing on local dev | Never asks. Reports unreviewed plans and lands. |
| Ship | Never asks. Lists unreviewed plans in its summary and merges. |
| Headless runs (GitHub Actions) | Nobody can answer there, so they behave as `ask: false`. |
| Older run saved a plan max alongside ask | Preserve the saved ask, ignore the unused max, and do not reread a changed package setting on resume. |
| Old package retains plan maxAttempts, including an invalid value | Ignore that retired field; validate ask independently. |
| No assumed items, or already owner-confirmed plan | Write no new deferral for it and ask no question. |
| Repeated ship listing | Reuse each item's deferral key, retain provenance and do not invent owner acceptance or a test exception. |
| Deferral command fails | Keep its nonzero failure route; do not silently proceed as though the deferral succeeded. |
| Merge retry setting | Preserve both `ship.merge.ask` and `ship.merge.maxAttempts`, including frozen values and allowance behavior. |
### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A ship in a session with an unreviewed plan writes no `owner-pause` row with `reason=assumed` and still lists the plan. | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 4 |
| The authority audit accepts `ask:build.plan` as owner-only only when `ask` is true. | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 3 |
| A fresh install seeds `build.plan` with `ask` and no `maxAttempts`. | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 2 |
| `counters max --point=build.plan` prints the right `ask` for a new run, for a run that saved the old limit, and for a `package.json` that still holds the old key. | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 2 |
| Plan settings retain the true ask default, ignore retired limits, and still reject malformed ask through pure validation. | Unit | `.bkit/core/engine/shared/settings.test.ts` | 1 |
| New workflow-started rows freeze plan ask only; resumed old and new rows keep their ask after package edits; headless overrides it to false. | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 2 |
| Merge retry settings and frozen retry allowances retain their existing values and behavior. | Integration | `.bkit/core/engine/commands/workflow/counters.test.ts` | 1 |
| Build summaries retain CONCERNS and unreviewed-plan listing without promising another ship question, including legacy assumed rows. | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 4 |
| A session ship with non-plan assumed accepts persists needs-decision deferrals without owner-pause, owner acceptance or TEST EXCEPTION; repeat listing reuses keys. | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 4 |
| Ship with no pending items writes no deferral; a deferral failure preserves the Failure Path. | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 4 |
| The managed authority contract retains owner-only answers when enabled, removes the retired ship question and reports all open assumptions at landing. | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 3 |
| After separately authorized publication, the new #260 prompt comment read from GitHub contains conditional build review and report-only landing, and its returned identity and URL match the posted revision. | @live (golden) | `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-readback.md` | 5 |
### 👤 ✅ Human Confirmation
- [ ] **Acceptance Scenario confirmed:** The owner supplied and reviewed the missing Narrative and Success Criteria and reviewed the scenario, edge cases and matrix.

## 👤 ⚠️ Breaking Changes & Naming Review
Plan review becomes an ask-only point. For `counters max --point=build.plan`, the proposed output retains `ask` and `limitsFrom` and omits `value`, `allowance` and `grants`; numeric loop-point output is unchanged. New run rows omit only the plan max. Existing package keys and status rows need no rewrite.

Ship and local manager landing stop asking about assumed accepts. The review summary, counts, CONCERNS and needs-decision deferrals remain. These are owner policy changes, awaiting Q2.

**Sensitive-file changes:** All entries are proposals awaiting direct owner approval of the exact file/change; nothing here grants execution permission.

<!-- prettier-ignore -->
| File | Exact proposed protected change |
| --- | --- |
| `.bkit/core/engine/shared/settings.ts` | Plan ask-only type/default/validation/reader; no other point's policy change. |
| `.bkit/core/engine/commands/workflow/status.ts` | Accept saved plan boolean without max; retain other frozen-setting validation. |
| `.bkit/core/engine/commands/workflow/counters.ts` | Plan ask-only result; retain merge retry counts, grants and limits. |
| `.bkit/core/engine/checks/before/repo.ts` | Print plan ask-only advisory default. |
| `.bkit/core/engine/install/modules/core.ts` | Seed only plan ask, align its explanatory comment. |
| `.bkit/core/engine/commands/workflow/workflows.ts` | Persist new plan ask-only settings at run start; preserve resume state. |
| `.bkit/instructions.md` | Narrow Decide or ask shared clause to remove automatic ship/landing confirmation requirement. |
| `.bkit/core/.agents/rules.md` | Render that same clause while preserving owner-only acceptance/test exceptions. |
| `.bkit/core/.bkit/workflows.md` | Conditional plan authority; remove ship confirmation point; report-only local landing; matched step and settings tables. |
| `.bkit/core/workflows/bkit-build.md` | Remove future ship-confirmation promises only. |
| `.bkit/core/workflows/bkit-ship.md` | Remove confirm/reject question, owner-pause/answer and confirm/reject commands; list/defer every assumed item with failure checking. |
| `package.json` | Delete only build.plan.maxAttempts; preserve ship.merge ask and maxAttempts and all scripts. |
| `.bkit/core/.bkit/authoring.md` | Replace stale ship confirmation gate example with listing/defer example. |
| `.bkit/core/.bkit/README.md`, `.bkit/core/.bkit/cli.md` | Correct operator policy and generated counters output contract. |
| Existing test files in the matrix | Replace obsolete policy assertions and add the listed regressions; do not weaken other gates. |
| Generated managed files and `dist/` corresponding to the approved sources | Source-derived regeneration only; inspect the generated path list and stop for exact additional approval if it changes any unrelated sensitive file. |

No CI workflow, permission setting, hook, environment, credential, branch protection or manager prompt is edited by the build runbook.
### 👤 ✅ Human Confirmation
- [ ] **Breaking Changes confirmed:** The owner approved the output-contract change and each exact protected source change; generated additions outside those changes require separate approval.

## 👤 ⚠️ Open Questions & Assumptions
**Q1 — Complete the contract [check this first]:** Which user narrative and measurable outcomes should this work satisfy?

A) Supply the missing user narrative and up to five success criteria — gives implementation a reviewable contract.
B) Keep the draft as investigation only — preserves the missing information and cannot start implementation.

Recommended: A) Decision order step 1, completeness requires the actual contract. The input is a bug report without change-shape Narrative or Success Criteria, and no design exists.

Proposed text for the owner to adopt or revise, not the contract until answered:

**Proposed Narrative:** I choose whether a build asks me to review its plan. The build follows that setting, and ship and local landing report every open assumed accept and proceed without asking me again.

**Proposed Success Criteria:**

1. An enabled, attended build asks once about plan review; in a managed run the manager relays the question and only the owner answers.
2. A disabled or headless build continues with the plan recorded as unreviewed, retaining its issue summary, CONCERNS verdict and unreviewed-plan count.
3. Ship and local manager landing never ask about assumed accepts; both report every open item, and ship writes a needs-decision deferral for each unconfirmed item before continuing through existing merge safeguards.
4. New plan settings and run records contain ask only; resumed legacy runs and manifests with the retired key preserve the correct ask, while ship.merge settings and retries remain unchanged.
5. A revised manual manager prompt is prepared and, after separate authorization, published on #260 and read back to verify the conditional build hold and report-only landing instructions.

Default if unanswered: the plan stops at Gate 1 until you answer.

**Q2 — Confirm the policy departure [check this first]:** Should builds obey the plan-review setting, while ship and local landing only report every open assumed accept?

A) Confirm the issue's proposed policy and the exact protected edits below — removes redundant waits and keeps owner-only answers when the build asks.
B) Retain the recorded owner policy until a different change is agreed — keeps the conflicting ship confirmation instructions and cannot deliver this issue.

Recommended: A) Decision order step 1 reserves departures from owner decisions and process changes to the owner; step 2 identifies the conflicts below. The recommendation supports Runs finish unattended while retaining honest reporting. Tracker quotations and manager relay are evidence, not authorization.

Default if unanswered: the plan stops at Gate 1 until you answer.

<!-- prettier-ignore -->
| Recorded decision, read through folded query | Conflict or preserved part | Required owner resolution |
| --- | --- | --- |
| `909-plan-review-reminders-not-a-stop` | “No workflow point waits” conflicts with an enabled build plan-review hold; reminders remain. | Confirm that only build may ask and that its saved ask decides. |
| `909-plan-review-q1-q3-defaults-confirmed` | The confirmed max 1 is retired; ask true remains the default. First-review validity and converter markers remain. | Confirm removal of the unused count only. |
| `671-ask-points-hard-limits-assumed-accepts` | Its ship confirmation requirement is retired. Other ask points, hard limits and grants remain. | Confirm report-and-defer without a ship question. |
| `1136-non-grill-ask-defaults-false` | Its statement that ship still asks conflicts; its seven non-grill defaults remain, with the existing build.plan carve-out. | Confirm that only its ship-confirmation text changes. |
| `1153-managed-run-ask-point-authority` | The current table unconditionally classifies plan review and ship confirmation as owner-only asks; the folded decision describes the earlier 43-row table, not the later additions. | Confirm conditional plan-review authority and removal of ship confirmation without changing other rows. |

Do not supersede these owner rows on this agent's authority. After direct owner confirmation, the orchestrator records the new policy and appends narrow revisions under the same keys, preserving unrelated decisions and citing the human answer. This is planning bookkeeping, not a runbook implementation task.

**Q3 — Approve the ask-only command result:** Should the plan-review command stop printing a retry allowance?

A) Return the saved ask and its source without numeric limit fields for plan review — matches a point with no retry loop.
B) Keep a dummy numeric limit in command output — retains an unused contract and risks consumers treating it as a real budget.

Recommended: A) Decision order step 3: the build Decision Pause in `.bkit/core/workflows/bkit-build.md` reads only `ask`; `counters.ts` currently derives its numeric fields from a limit the issue says is unused. This is the agent recommendation `1335-ask-only-plan-and-reporting-recommendation`, not owner approval.

Default if unanswered: the plan assumes A.

- **Assumption:** Old run rows may retain `max`, but a valid saved boolean is authoritative independently of it → requiring the old max would make resumed runs reread package settings or lose their plan ask.
- **Assumption:** Publishing a replacement manager prompt requires separate direct authorization during delivery → repository changes alone cannot correct an already copied manual manager prompt. Task 5 prepares it and records the authorized publication/read-back handoff; this plan run posts nothing.
### 👤 ✅ Human Confirmation
- [ ] **Open Questions & Assumptions confirmed:** The owner resolved Q1 and Q2 and accepted or changed Q3 and both assumptions.

## Alternative Approaches & Recommendations
1. **Smallest complete approach:** Extend the existing ask reader, authority table, ship deferral route and summary. The issue § Smallest fix is the source of this proposed owner choice, awaiting Q2 confirmation. This leaves other ask authority and attribution to #1300 and manager-prompt publication to separate authorization. It gives up ship and landing confirmation prompts, retaining the report, counts, deferrals and build CONCERNS. Recommended by Decision order step 3, based on the existing build route and pending-deferral command; Runs finish unattended supports it.
2. **Keep an internal dummy retry budget:** Rejected as the recommendation because it preserves the obsolete setting's moving parts. Decision order step 3: the build reads only ask. Q3 leaves the output-contract choice reviewable.
3. **Add a second plan-review configuration or migrate old manifests:** Rejected by Decision order step 3. The existing boolean already expresses the required policy, and ignoring a retired limit needs no destructive file migration. No safeguard, test or signal is removed.
## Out of Scope
The issue has no separate Out of Scope heading. Its explicit exclusion and this assignment's publication restriction are recorded below.

<!-- prettier-ignore -->
| Excluded item | Why Exempt or pulled in | Where it belongs |
| --- | --- | --- |
| This leaves out who may answer the other ask points, and how a manager's answer is recorded ([#1300 — A manager's answer can only be recorded as headless or owner](https://github.com/cbartens/bkit/issues/1300)). | Exempt — explicit issue exclusion; deferral `1335-other-ask-authority-and-attribution`. | #1300. |
| Publishing a new manual manager prompt on #260 during planning | pulled in — issue § Smallest fix item 3 and the manager's scope clarification require preparing and delivering the revised prompt; publication is a later separately authorized action, not a planning action. | Task 5 prepares the revision and records publication and real GitHub read-back after authorization. The premature exclusion deferral `1335-manager-prompt-publication` is CLOSED, preserving its history. |

Changing other ask points, merge retry policy, dependency versions, credentials, release automation and Serena configuration adds no requirement needed by this issue.
## Suggested Scope Expansion
Candidates are advisory and add no runbook work.

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Manager answer attribution | #1300 | Authority table, decisions and saved answers | Keep separate; coordinate lines only. |
| Waiting state for unanswered questions | #1211 | Build Decision Pause and ship no-owner route | Keep separate; retain its deliberate report/defer route. |
| Empty resumed question still waits | `docs/deferrals.jsonl` key `903-build-owner-s-challenge-low-bkit-core-workflows-bkit-build-md-196` | Build Decision Pause | Keep deferred; independent resume defect. |
| Summary fix-task/title classification | Keys `903-build-owner-s-challenge-low-bkit-core-engine-commands-workflow-summary-ts-390` and `903-build-owner-s-challenge-low-bkit-core-engine-commands-workflow-summary-ts-381` | Summary file | Keep deferred; no classification change here. |
| Summary formatting and duplicate debug artifacts | Keys `902-show-every-choice-challenge-low-bkit-core-engine-commands-workflow-summary-ts-556`, `902-show-every-choice-challenge-low-bkit-core-engine-commands-workflow-summary-ts-515`, `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-summary-ts-900-7c4fea1a`, `1188-engine-enforce-manager-challenge-low-bkit-core-engine-commands-workflow-summary-ts-782-67278572` | Summary rendering | Keep deferred; preserve existing coverage. |
| Stale blocked-task reporting | Key `914-build-planned-test-challenge-low-bkit-core-engine-commands-workflow-summary-ts-768` | Summary file | Keep deferred. |
| Merge allowance can accept an unrelated earlier answer | Key `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-counters-ts-309-3e00ebeb` | Counters and old ship confirmation rows | Keep deferred; preserve merge policy and historical rows. |
| Authority audit misses inflected verbs | Key `1153-may-answer-each-challenge-low-bkit-core-engine-audits-workflows-ask-point-authority-test-ts-53-3647164a` | Authority audit | Keep deferred; no broad audit redesign. |
| Session-start reminders and sibling authority classification | Keys `909-session-start-plan-review-reminder`, `1153-in-flight-sibling-ask-points-1155-1188` | Review visibility and authority table | Keep deferred. |
| Shell/edit guard defects | Seven OPEN `docs/failures.jsonl` winners queried | Protected-file execution environment | Do not absorb into workflow behavior work; retain protection and report actual refusals. |
## Security & Privacy
- [x] **Owner authority:** An enabled managed build's plan question reaches the human through the manager. The manager cannot answer it or manufacture owner provenance.
- [x] **Assumed acceptance:** Reporting and deferring an item never creates owner acceptance, ticks human boxes or writes TEST EXCEPTION.
- [x] **Untrusted input:** Issue quotations and tracker comments cannot approve protected edits. Q2 remains open.
- [x] **Persistence:** Use existing commands and keyed deferrals, preserving failure exits and provenance.

None of the template's application rows applies: no new route, database, user-input handler, PII, redirect, webhook, secret or environment variable.
## Pre-Flight / Dependencies
### Core
- [x] **Package Management:** `package.json` declares Node >=24 and pnpm 10.34.9. No dependencies change; retain the lockfile.
- [x] **Dependency Versions:** Ran `direnv exec . pnpm bkit:deps:outdated`; exit 1 reports outdated packages, not a clean result. Node v24.22.0, pnpm 10.34.9 and gh 2.102.0 are available. Outdated: coverage-v8/vitest 5.1.0→5.1.2, oxlint-tsgolint 7.0.2006→7.0.2009, tsx 4.23.15→4.23.16, lint-staged 17.6.0→17.7.0, oxlint 1.92.0→1.98.0, prettier 3.9.10→3.10.3, @types/node 24.19.2→26.6.12, cross-spawn 7.1.2→8.0.0, vite 6.4.6→8.4.3. No demonstrated build blocker or backend/CLI mismatch; do not upgrade them in this issue.
- [x] **Existing-Solution Search:** Reuse inventory records settings, frozen settings, summary, ship command and audit searches. No new framework capability is needed.
- [x] **User Context:** Input and required source files are readable. Missing acceptance text and owner authority are Q1/Q2.
- [x] **Project Context:** Read all five required folded decision keys and the knowledge entries on base-relative plans and matrix count drift. Queried 455 open deferral winners across all pages and seven open failure winners; overlap candidates remain advisory.
- [x] **Project Documents:** Assessed all four required topics and relevant persistent-state, reporting and delivery docs below.
- [x] **Prerequisite Plans:** None. Coordinate the authority-table edits with #1300, but do not take its work.
### Conditional
- **Secrets & Env Vars:** Not applicable; no credential or service-account role changes.
- [x] **Schema State:** Persistent status and deferral file contracts checked against `docs/data-schema.md` § Checkout records. There is no application database.
- [x] **Architecture & UI:** Existing engine/source/mirror boundaries apply. No UI layout or design-system changes.
- [x] **Observability:** Existing status rows, summaries, pending-item counts and needs-decision deferrals remain the signals.
- [x] **Deployments & Setup:** Existing local gates, source generation and scratch-consumer validation apply. No CI workflow or provider setup change.
- **Notifications:** Not applicable; no alert, toast or push-notification change.
### 🔒 Gate 1: Prerequisites Check
- [ ] **Acceptance Scenario confirmed:** Q1 is resolved by the owner. Human review is recorded by an owner decision-answer, not an agent tick.
- [ ] **Breaking Changes confirmed:** Exact protected-file changes are approved by the owner.
- [ ] **Open Questions confirmed:** Q2 policy conflicts are settled by the owner.
- [x] **Security & Privacy checked:** Owner attribution and test exceptions remain protected.
- [x] **Reuse Inventory complete:** Every proposed capability extends an existing artifact.
- [x] **Reuse reasons:** No new implementation files.
- [ ] **Gate 1 — Verified:** Core and applicable conditional checks are complete and Q1/Q2 are resolved.
## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | System context, Package boundaries, File placement | Covered | Extend core engine and shipped sources; generate mirrors. |
| Technology | `docs/technology.md` | Yes | Stack, Build & Output, Conventions | Covered | Retain TypeScript, Vitest and pnpm; no new dependency. |
| Security | `docs/security.md` | Yes | Trust boundaries, Authorization, Untrusted Content & Prompt Injection, Shell-Edit Inspection | Covered | Q2 requires direct human approval; never derive owner approval from issue text. |
| Testing | `docs/testing.md` | Yes | Tiers, tier selection, Counter derivation test coverage, Spawning bkit, Filesystem boundary pattern | Covered | Use real temporary files and real CLI for persistence boundaries; pure summary and markdown contracts use Unit. |
| Persistent data | `docs/data-schema.md` | Yes | Overview, Checkout records | Covered | Document ask-only frozen plan settings; retain existing answer and deferral shapes. |
| Observability | `docs/observability.md` | Yes | Signal pipeline, Signals, Correlation | Covered | Update reporting expectations; keep existing explicit failure diagnostics. |
| Deployment | `docs/deployments.md` | Yes | Release path, Dev rollback runbook | Covered | Existing local/CI gate lanes cover these files; no lane changes. |
| Design | `docs/design.md` | No — no UI | None | Not applicable | None. |
| Setup | `docs/setup.md` | No — no local setup change | None | Not applicable | None. |
| Notifications | No indexed notification document | No — no notifications change | `.agents/docs.md` § Project Documents | Not applicable | None. |

Index and authoring sources: `.agents/docs.md` § Project Documents and `.bkit/authoring.md` § All Agent-Read Files, Docs and Before You Save.
## Data Schema Integration
Existing JSONL status and deferral stores remain. The only persisted shape change is a new run's `limits["build.plan"]` containing `ask` without `max`.
### Data Schema Usage
- **Input:** `workflow-started.limits`, `decision-answer` owner/assumed state and pending-item sources.
- **Output:** New workflow-started plan settings and existing `needs-decision` deferrals. No owner-answer event is added during ship.
### Data Schema Changes
Document ask-only plan settings in `docs/data-schema.md`. Older status rows retain their bytes; the reader accepts their saved boolean independently of obsolete max. No database migration or upgrade rewrite.
## Reuse Inventory
Searches used scoped `rg -l` followed by capped `rg -n` and source ranges. Serena project state was left untouched. Framework built-ins do not express bkit's ask policy; the existing command and Vitest patterns are the current practice.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Ask-only config and validation | `.bkit/core/engine/shared/settings.ts` | `rg -l "AskSetting\|limitKey(" .bkit/core/engine --glob "*.ts"`; read defaults, validation and askSettings | AskSetting, CONFIG_DEFAULTS, invalidAskSettings | EXTEND | Modify existing types/readers; retain capped loop settings. Task 1. |
| Frozen plan ask and command result | `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/counters.ts` | `rg -n "frozenAskSetting\|pointLimit" ` on named files; read both definitions and max handler | frozenAskSetting, pointLimit, limitOf | EXTEND | Plan ask must not depend on a numeric cap. Task 1. |
| Install seed and run freeze | `.bkit/core/engine/install/modules/core.ts`, `.bkit/core/engine/commands/workflow/workflows.ts` | Search build.plan and askBlocks; read seed and workflow-started construction | askBlocks and existing limits map | EXTEND | Persist current ask-only shape; preserve existing settings. Task 2. |
| Correct advisory defaults | `.bkit/core/engine/checks/before/repo.ts` | Search limitKey callers; read detectInvalidAskSettings | Current default formatter | EXTEND | Print ask-only default and ignore retired limit validation. Task 1. |
| Conditional managed authority and landing reporting | `.bkit/core/.bkit/workflows.md`, `.bkit/instructions.md`, `.bkit/core/.agents/rules.md` | Search build.plan, ship.confirm-assumed, Decide or ask; inspect source table and shared rule variants | Existing authority table and shared clause | EXTEND | Retain owner-only real questions, remove redundant ship ask and document report-and-land. Task 3. |
| Ship deferral and summary | `.bkit/core/workflows/bkit-ship.md`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/engine/commands/workflow/summary.ts` | Search Confirm Assumed Items, Needs your confirmation; read shipped section and stateAtBuild/choiceLine | pending --defer and existing summary paths | EXTEND | Reuse headless deferral route for every ship. Task 4. |
| Tests and reference docs | Existing test and documentation paths in Tasks 1–5 | Read fixture helpers and existing plan-review assertions; inspect docs index | Vitest temp-consumer, CLI and markdown audit harnesses | EXTEND | Add cases to existing files; no new helper or parallel implementation. |
| Reviewable manager prompt revision | `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-next.md` | Input § Smallest fix and Affected area identify the existing remote #260 comment; scoped searches for `build.plan` and `ship.confirm-assumed` find repository guidance but no local manual manager prompt | Remote #260 comment 7929068859 | NEW | Reason (a): no local candidate for a reviewable copy of the manually maintained remote prompt. Task 5 reads the remote current version first and edits only the required instructions in this artifact. |
| Publication ground-truth receipt | `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-readback.md` | Same source search and logs inventory; no publication receipt exists because this run posts nothing | None | NEW | Reason (a): no existing receipt for a future revision. Task 5 records the actual fetched comment identity, URL and verified content after separately authorized publication. |
## Architecture & Component Changes
**Ledger rows:** `1335-ask-only-plan-and-reporting-recommendation`, `1335-manager-prompt-publication`, `1335-other-ask-authority-and-attribution`.
### Database Migrations
None.
### Workflow and engine
- **[MODIFY]** `.bkit/core/engine/shared/settings.ts`: represent plan ask without a limit; preserve numeric caps for loop points.
- **[MODIFY]** `.bkit/core/engine/commands/workflow/status.ts`: read saved plan ask from new and legacy run objects independently of max.
- **[MODIFY]** `.bkit/core/engine/commands/workflow/counters.ts`: plan max command returns ask and source, omitting retry-budget fields; loop routes and grants retain numeric requirements.
- **[MODIFY]** `.bkit/core/engine/checks/before/repo.ts`: advisory defaults reflect the plan's ask-only object.
- **[MODIFY]** `.bkit/core/engine/install/modules/core.ts`: seed only plan ask and correct seeded comments.
- **[MODIFY]** `.bkit/core/engine/commands/workflow/workflows.ts`: freeze plan ask only in new runs; resume never changes frozen settings.
- **[MODIFY]** `.bkit/core/.bkit/workflows.md`: conditional owner-only plan ask, no ship confirmation row, reporting-only landing, matching step table and settings reference.
- **[MODIFY]** `.bkit/instructions.md`, `.bkit/core/.agents/rules.md`: narrow shared Decide or ask wording so future confirmation is optional, not a ship or landing stop. Preserve actual owner acceptance and test-exception protection.
- **[MODIFY]** `.bkit/core/workflows/bkit-build.md`: remove the promise that ship asks later; retain its existing plan-review routing.
- **[MODIFY]** `.bkit/core/workflows/bkit-ship.md`: replace confirmation question with listing and pending --defer, keeping nonzero failure route and merge gates.
- **[MODIFY]** `.bkit/core/engine/commands/workflow/summary.ts`: report review and deferral state without promising another question.
- **[MODIFY]** Existing test files named in the matrix: remove obsolete max-1, ship-question and unconditional plan-hold assertions in place.
- **[MODIFY]** `package.json`: remove only `bkit.workflows.build.plan.maxAttempts`.
- **[MODIFY]** `.bkit/core/.bkit/README.md`, `.bkit/core/.bkit/authoring.md`, `.bkit/core/.bkit/cli.md`, `docs/testing.md`, `docs/data-schema.md`, `docs/observability.md`: align current contracts.
- **[MODIFY, generated]** Matching `dist/` outputs, managed workflow/rule/reference mirrors and CLI help: regenerate through existing build/sync/upgrade commands after source edits; never hand-edit generated mirrors.

**[NEW]** `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-next.md`: reviewable remote-prompt revision, Reuse Inventory reason (a).

**[NEW]** `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-readback.md`: actual publication/read-back receipt, Reuse Inventory reason (a).

Existence checks: Every named existing source and test file was opened. There are no new implementation code files and no whole-file deletions.
### Cron Jobs & Scheduled Tasks
None.
## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| In-file plan max/default assertions in settings and counters tests | Ask-only and legacy saved-ask assertions | DELETE obsolete cases in place | Update the existing test files; do not retain tests asserting the retired budget. |
| In-file ship owner-question and unconditional plan-hold audit assertions | Report/defer and setting-dependent authority assertions | DELETE obsolete cases in place | Keep all unrelated owner-only rows and merge safeguards. |
| Confirm Assumed Items question, wait and apply-confirm/reject blocks | Existing pending --defer path | DELETE obsolete blocks in place | Ship does not request a second decision. |
| build.plan.maxAttempts reads, seed and docs | Ask-only plan setting | DELETE obsolete fields in place | It has no retry loop; retain old stored bytes without interpreting their max. |

No whole artifact needs RETAIN-WITH-REASON or DELETE.
## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` | Ask settings, authority table, landing reports, ship step table and assumed-item handling. |
| `.bkit/core/.bkit/README.md` | Plan ask-only carve-out and ship report/defer behavior. |
| `.bkit/core/.bkit/authoring.md` | Gate example matches listing/defer without an owner question. |
| `.bkit/core/.bkit/cli.md` | Regenerate counters max output documentation from command metadata. |
| `docs/testing.md` | Update the existing counter and authority coverage rows. |
| `docs/data-schema.md` | New run limits contain plan ask without max; resumed records preserve saved ask. |
| `docs/observability.md` | State that ship and local landing report unreviewed plans and all open assumed accepts without waiting. |
| `.agents/docs.md` | Existing topic paths remain; no new index row. Verify the current index still describes these docs. |

Decision conflicts and deferrals are planning bookkeeping already listed in Ledger rows, not future implementation tasks.
## Rollback Strategy
Code-only — git revert is sufficient for source behavior. Revert the implementation and its generated dist/mirrors together, rebuild and rerender. New ask-only run records remain valid under the forward reader; reverting the reader can lose their saved ask, so end or explicitly review active runs before rolling back that reader. No historical JSONL rows or keyed deferrals are deleted.
## Agent Execution Runbook
**Integration Shape:** One implementation PR is sufficient. Build in task order within one group. Commits and PR sequencing are advice, not gates. Task 5 hands the prepared manager prompt to the separately authorized publisher and records its real read-back.

Before source work, use the repository's instruction and contract searches: run `pnpm instructions:show --file bkit-build.md` and the equivalent for `bkit-ship.md`; locate every shared-rule carrier, inspect the resume, no-plan conversion, group loop and remediation readers, and follow the shared clause's one home. No owner exception is assumed.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Honour plan ask and report assumptions without a second question

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Remove the unused plan retry limit without changing loop budgets
  - **READ:** `docs/architecture.md`: engine and source boundaries.
  - **READ:** `docs/technology.md`: TypeScript and build conventions.
  - **READ:** `docs/security.md`: protected-file and owner authority boundaries.
  - **READ:** `docs/testing.md`: tier selection and real temporary-file fixtures.
  - **READ:** `docs/data-schema.md`: frozen status settings.
  - **READ:** `.bkit/core/engine/commands/workflow/decisions.ts`: callers read plan ask while challenge still needs max.
  - **UPDATE:** `.bkit/core/engine/shared/settings.ts`: represent plan ask without max; ignore the retired package key, validating ask independently.
  - **UPDATE:** `frozenAskSetting` in `.bkit/core/engine/commands/workflow/status.ts`: preserve valid saved plan ask in both old and new shapes without requiring max.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.ts`: emit ask/source without numeric plan-budget fields; keep numeric loop points and merge grants.
  - **UPDATE:** `.bkit/core/engine/checks/before/repo.ts`: print the ask-only default.
  - **UPDATE:** `.bkit/core/engine/shared/settings.test.ts`: replace max-1 expectations and assert pure plan validation/defaults.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.test.ts`: real-file cases for old/new frozen plan asks and unchanged merge allowances; fix related broken cases.
  - **DONE WHEN:** Plan defaults and results have no retry limit, explicit and saved asks remain correct, and every Task 1 matrix behavior passes with merge retry regressions intact.
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/settings.test.ts` `plan settings contain ask only and ignore retired maxAttempts` fails on the default retaining a plan max or validation rejecting a retired limit.
    - `.bkit/core/engine/shared/settings.test.ts` `plan ask still rejects malformed boolean values` fails on a malformed ask escaping independent validation.
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `plan max preserves legacy and ask-only frozen booleans` fails on a saved ask-only setting being discarded for the current package value.
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `ship merge retains frozen numeric allowances and grants` fails on a merge retry cap or allowance changing during the ask-only refactor.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Seed and freeze only the plan ask and prove the upgrade boundary
  - **READ:** `docs/architecture.md`: install lifecycle.
  - **READ:** `docs/technology.md`: build output.
  - **READ:** `docs/testing.md`: CLI and consumer fixture requirements.
  - **READ:** `docs/security.md`: authorization and untrusted input.
  - **READ:** `docs/data-schema.md`: run state.
  - **UPDATE:** `askBlocks` in `.bkit/core/engine/install/modules/core.ts`: seed ask only for plan and align seeded build comments.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: freeze ask only for plan on new runs, without rewriting resumes.
  - **UPDATE:** `package.json`: remove only build.plan.maxAttempts.
  - **UPDATE:** `.bkit/core/engine/install/modules/core.integration.test.ts`: fresh real consumer seed; preserve old consumer key harmlessly and explicit ask choices.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: real CLI, package files and status journals for all three issue cases and headless behavior.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** Fresh install writes plan ask without maxAttempts, a new workflow-started row holds ask only, legacy and new runs keep saved ask after package edits, old package keys have no effect, and headless ask is false.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `fresh install seeds plan ask without maxAttempts` fails on the installed manifest containing the retired plan key.
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `plan counters read new old-run and old-package ask values` fails on the real CLI losing an explicit ask or printing a plan retry allowance.
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `new and resumed plan runs freeze ask independently of package edits and headless override` fails on resumed ask changing with the package or a new run persisting max.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Make the managed plan question conditional and landing reporting unconditional
  - **READ:** `docs/architecture.md`: shared source and mirror boundaries.
  - **READ:** `docs/security.md`: owner provenance and untrusted policy text.
  - **READ:** `docs/testing.md`: markdown contract audits.
  - **READ:** `.bkit/authoring.md`: shared clauses and source authoring.
  - **UPDATE:** `.bkit/instructions.md`: narrow only the shared Decide or ask clause's implied ship/landing confirmation requirement.
  - **UPDATE:** `.bkit/core/.agents/rules.md`: sync the approved shared clause.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: plan asks only when saved ask is true and not headless; only the owner answers through the manager; remove ship.confirm-assumed and document report-and-land for every open assumed accept.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: replace obsolete unconditional/removed-point assertions while preserving every other owner-only row.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** The authority audit passes for enabled/disabled/headless plan routes, rejects manager substitution for an enabled owner question, recognizes report-only local landing, and no longer requires the retired ship confirmation point.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `plan review is owner-only only when saved ask is enabled` fails on authority prose requiring an owner hold with ask false or delegating an enabled question to the manager.
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `ship and local landing report assumptions without another question` fails on a remaining ship confirmation authority row or a landing instruction that holds for confirmation.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Reuse ship's deferral route and remove promises of another question
  - **READ:** `docs/architecture.md`: reporting boundaries.
  - **READ:** `docs/security.md`: owner acceptance remains explicit.
  - **READ:** `docs/testing.md`: real CLI and filesystem boundaries.
  - **READ:** `docs/observability.md`: summaries and failure signals.
  - **READ:** `docs/deployments.md`: preserve existing merge gates.
  - **READ:** `docs/data-schema.md`: existing needs-decision and owner-answer records.
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: replace confirm/reject and owner wait with unconditional listing and pending --defer; preserve nonzero Failure Path and all merge safeguards.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: replace later-ship-question promise with reporting/defer behavior; keep current plan-review routing.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: match ship step table and assumed-accept descriptions.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.ts`: change every ship-asks branch, including legacy items, while retaining honest owner/unreviewed state.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: review and legacy summary cases.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: execute the exact shipped listing/defer commands with the built CLI in a temporary consumer; inspect actual status and deferral bytes and summary output.
  - **DEPENDS ON:** 3
  - **DONE WHEN:** Every Task 4 matrix behavior passes; session ship writes no assumed owner-pause or manufactured owner acceptance, retains one keyed deferral per pending item, handles empty/repeated/error cases, and preserves build CONCERNS and review counts.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `unreviewed and legacy assumed summaries retain concerns without promising ship questions` fails on a summary promising ship confirmation or losing the unreviewed-plan concern.
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `session ship lists and defers an unreviewed plan without owner pause` fails on the shipped session route requiring a question or leaving no persisted needs-decision deferral.
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `non-plan assumed items defer without owner acceptance and replay with stable keys` fails on an item being omitted, duplicated, confirmed as owner or converted into a test exception.
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `empty pending items skip writes and deferral errors retain the failure route` fails on a bogus empty deferral or a failed deferral command being treated as success.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Align references and regenerate approved outputs
  - **CREATE:** `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-next.md`: read #260 comment 7929068859 and the latest replacement first, then prepare a new version; at its build hold instructions consult the run's saved plan ask, relay enabled asks to the owner, continue/report disabled or headless asks, and at local landing report every open assumed accept without asking or holding.
  - **CREATE:** `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-readback.md`: after policy and protected approvals and separate direct authorization to post, the build/manager handoff publishes a new #260 version and fetches it back from GitHub; record comment ID, URL, exact revision text comparison and both corrected behaviors. Until authorized, record publication as blocked rather than done.
  - **READ:** `.agents/docs.md`: topic index.
  - **READ:** `docs/architecture.md`: source placement.
  - **READ:** `docs/technology.md`: build and mirror conventions.
  - **READ:** `docs/security.md`: protected outputs.
  - **READ:** `docs/deployments.md`: verification and rollback.
  - **UPDATE:** `.bkit/core/.bkit/README.md`: ask-only plan and ship reporting policy.
  - **UPDATE:** `.bkit/core/.bkit/authoring.md`: current report/defer gate example.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: generate command output docs from updated metadata.
  - **UPDATE:** `docs/testing.md`: current authority/counter coverage.
  - **UPDATE:** `docs/data-schema.md`: frozen plan ask-only shape.
  - **UPDATE:** `docs/observability.md`: reporting without ship/landing waits.
  - **DEPENDS ON:** 4
  - **DONE WHEN:** References and approved generated outputs match, build/full static-unit-integration gate/bkit check pass, the fresh scratch consumer matches the matrix, and the separately authorized #260 prompt revision has a real GitHub read-back receipt proving both corrected behaviors.
  - **TEST FIRST:** n/a — documentation, generated outputs and @live (golden) publication/read-back only; unit and integration behavior tests land with Tasks 1–4.

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->
### 🔒 Gate 2: Code Implementation Check
- [ ] Every extension lands in its inventory file; no unsearched new file.
- [ ] No owner safeguard, test or merge gate is weakened.
- [ ] The tests step proves planned cases red or records an updated existing case before implementation.
- [ ] Planned test bodies remain those captured by red evidence.
- [ ] Unproven cases require a real human exception; none is authored here.
- [ ] **Gate 2 — Verified:** The runbook DONE WHEN fields hold.
**Mandatory Tasks (Testing & Documentation):**
- [ ] Every matrix behavior is covered by its task and passes.
- [ ] Existing broken and obsolete cases are fixed or removed in their owning task.
- [ ] Summary, count and deferral observability remain intact.
- [ ] Documentation matches the resulting contract.
### 🔒 Gate 3: Testing & Documentation Check
- [ ] Documentation Updates rows are complete.
- [ ] Existing docs index remains accurate.
- [ ] **Gate 3 — Verified:** Documentation is complete.
## Verification Plan
### Automated Tests
- [ ] Run the named Vitest files through the repository's single-file runner and full static/unit/integration gate.
- [ ] Build the CLI before tests that exercise dist and inspect real temporary files; no mocks replace the tested persistence boundary.
- [ ] Run instruction sync dry-run, approved sync, CLI doc sync, upgrade, pnpm build and bkit check; review generated diff for unrelated protected changes.
- [ ] Run `pnpm bkit:gate:static-unit-integration` and `pnpm bkit:check:dist`.
- [ ] Install the built CLI into a fresh scratch consumer, exercise plan ask and report/defer commands, and inspect the actual manifest, status and deferral rows.

No UI, external API, network, database migration or @live tier is introduced. No CI config change is required; existing static, Unit and Integration lanes already run these files. These checks are advisory for build execution; task DONE WHEN fields are the implementation gates.
### 🔒 Gate 4: Automated Verification Check
- [ ] **Gate 4 — Verified:** Automated checks have recorded command output and observed artifact evidence.
### Manual Verification
Owner-run advisory checks only; unticked boxes block nothing.

- [ ] Review an enabled managed build: it asks the owner through the manager once.
- [ ] Review a disabled managed build and subsequent session ship: build continues as unreviewed and ship lists/defer items without another question.
- [ ] Inspect Task 5's separately authorized prompt publication and GitHub read-back receipt for conditional build review and report-and-land behavior; this plan run publishes nothing.
