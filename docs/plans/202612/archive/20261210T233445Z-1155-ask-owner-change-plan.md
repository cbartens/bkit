<!-- bkit:anchor
baseSha: 525787f01a66df5a400b5929a0850e3175eff1bc
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.2.0
-->

Verdict: PASS

<!-- verdict:end -->

# Ask the Owner When a Change Touches CI Files or Other Set Paths Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

Replace the unstructured wait with a durable question before the first edit to an explicitly protected file and a scope check at publication. Reuse the branch diff scanner and Decision Pause records. The owner approves a specific planned change once; that approval carries through implementation, verification, fixes, retries and publication within its approved scope. This applies to mandatory CI paths and additional configured paths, including held/local and delegated work.

**Workstream dependencies:** None. This plan covers issue #1155 without a parent design or separate workstreams.
**Related Issues:**

- #1155 — Ask the owner when a change touches CI files or other set paths (open) — https://github.com/cbartens/bkit/issues/1155
- #1012 — Project goals audit (open) — https://github.com/cbartens/bkit/issues/1012
- #1151 — Rules: say what to do in a workflow when a rule asks a person (closed) — https://github.com/cbartens/bkit/issues/1151
- #1082 — Area: Workflow reviews, gates and checks (open) — https://github.com/cbartens/bkit/issues/1082
- #1143 — Guard: refuse once instead of asking; manager reviews retries (closed) — https://github.com/cbartens/bkit/issues/1143

## 👤 ⚠️ Acceptance Scenario

### Narrative

I'd prefer to be asked about planned change up front and once I approve all can happens afterwards without further approval.

### Success Criteria

- Before the first protected-file edit, including held/local, delegated and later fix work, the workflow obtains the original human's approval of the specific planned change through a resumable Decision Pause.
- Implementation, verification retries and publication within that approved scope continue without another approval when bytes or the base change; materially different planned protected-file work requires a new answer.
- The actual candidate is checked against the approved scope and both compared trees' policies before every build/debug/ship publication route; missing, ambiguous or unproved scope remains pending.
- A project can add patterns without editing a workflow; custom protected files require the same one-time approval of the specific plan before editing and continue within that scope without another answer.
- Questions name the planned files and effects and retain stop and safe snapshot-bound revert; unrelated work and ordinary runs are preserved.

### Process Sketch

- **WHEN** a task or fix intends to edit any protected path, including local or delegated work **→ THEN** the owner sees its specific planned paths, effects and limits before the first edit.
- **WHEN** the original human approves that plan directly or through a verified manager relay **→ THEN** the durable approval accompanies implementation, verification and publication within that scope.
- **WHEN** ordinary implementation or a retry changes bytes or the base within approved scope **→ THEN** evidence is refreshed and work continues without another approval.
- **WHEN** planned protected-file work becomes materially different, or its scope cannot be proved **→ THEN** the next protected-file edit and publication remain pending for the specific scope question.
- **WHEN** the owner selects revert or stop **→ THEN** revert restores only its separately reviewed current snapshot, or stop leaves a resumable suspension.
- **WHEN** no planned or actual protected change exists **→ THEN** the existing route continues; custom protected paths use the same approval timing as CI.
- **WHEN** settings, provenance or candidate evidence cannot be read safely **→ THEN** the operation stays pending or reports its diagnostic without a clean approval result.

### Concrete Example

**Setup:** An owner is supervising a managed build. A task is about to change a file under `.github/workflows/`; no protected-file edit has occurred.

**Steps:**

1. Before dispatching the edit, the manager presents the specific planned file changes, intended behavior, limits, reason and recommendation to the owner, with approve and stop choices; revert is available for an existing reviewed snapshot.
2. The owner approves that planned change → the workflow verifies the original human response, stores its link to the immutable plan and passes that approval to the implementing agent.
3. Implementation and verification revise the candidate within the approved scope → the workflow records concrete scope evidence, checks the actual outgoing candidate and publishes without another approval, even after a base change.

**Outcome:** The owner answers once before protected-file editing. The planned change proceeds through publication with a durable scope approval; materially different protected-file work or unproved scope stays pending.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| No planned or actual listed path changes. | No question or decision artifact is created; the existing route continues. |
| A project adds another protected pattern. | Its files require the same one-time planned-change approval before editing across build/debug/ship, including held/local and delegated work; in-scope continuation needs no further answer. |
| Protected-file review occurs in a managed run. | The manager presents the specific planned change and verifies the original human answer; a standing run grant or recommendation cannot approve it. |
| An answer is missing, headless or assumed. | The first protected-file edit and publication remain paused; no default acceptance or Failure Path replaces the required answer. |
| Protected-file work is held/local, delegated or enters a later fix loop. | Before its first protected-file edit, that operation must carry the verified scope approval or pause; a publication=false run does not bypass this condition. |
| Bytes or the base change during approved implementation or retries. | Refresh candidate evidence and preserve the plan approval when scope remains proved; do not ask again solely because a snapshot changed. |
| Planned protected-file work becomes materially different. | Ask for the changed plan before its first edit; the prior approval does not cover the new scope. |
| Candidate scope is ambiguous, unproved or cannot be attributed. | Keep protected-file editing and publication pending for clarification; no arbitrary YAML equivalence or missing-evidence default counts as approval. |
| A committed incoming protected-file change lacks prior scope approval. | Keep publication pending and present the specific proposed adoption with its actual diff; approval does not retroactively establish that an earlier edit was authorized. |
| A protected file is added, deleted, renamed or has a binary diff. | The review includes the full change representation; both sides of a rename are checked and a binary change is identified with its object identities. |
| The owner selects revert. | Require a separate current-snapshot revert answer; restore only that reviewed snapshot to its stated base, preserve unrelated work and rerun affected gates. A plan approval never authorizes destructive revert. |
| The owner selects stop, or the session is interrupted. | The decision remains durable and resumes at the saved pre-edit or publication operation without failure routing. |
| A pattern is malformed, the base is unavailable or Git fails. | The command reports the exact problem, produces no clean or approval result and blocks publication. |
| A changed path has spaces or unusual characters. | Git paths are read as NUL-delimited values and passed as literal argv entries. |
| No task or finding can be proved to own a changed file. | The review says attribution is unavailable and shows the relevant commits; it does not invent an origin. |
| Publication pauses after close preparation or a previously DONE publication step. | Restart returns the same review identity and publication operation, preserves final-return data and performs close effects only once, using Q4's owner-confirmed lifecycle. |
| Extra protected patterns match review or answer records. | Q5's owner-confirmed storage policy applies without silently excluding configured files; one-time planned approval precedes their edits and remains independent of record bytes. |
| Debug replays selected commits after the remote base moves. | Scope checking uses the prepared replay candidate and fresh target on each attempt, excludes foreign local commits not replayed and preserves in-scope plan approval; revert still binds that reviewed snapshot and target. |

### Derived Test Matrix

Types follow `docs/testing.md` § Which tier does a behaviour need? Local Git and persisted decision boundaries use Integration tests with real temporary repositories and files. No external service boundary changes.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Missing settings retain CI protection; project patterns add to it. | Unit | `.bkit/core/engine/shared/settings.test.ts` | 1 |
| Empty settings cannot remove mandatory CI review. | Unit | `.bkit/core/engine/shared/settings.test.ts` | 1 |
| Malformed patterns are reported without a clean scan. | Unit | `.bkit/core/engine/shared/settings.test.ts` | 1 |
| No matching path returns continue without creating a pause. | Integration | `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` | 2 |
| Real Git additions, edits, deletions and renames include every protected side and full patch. | Integration | `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` | 2 |
| Binary changes and unusual filenames retain exact identities. | Integration | `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` | 2 |
| A review includes task or finding evidence, or explicitly unavailable attribution. | Integration | `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` | 2 |
| Missing bases and Git failures block publication without a clean result. | Integration | `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` | 2 |
| Candidate snapshots refresh when base/content changes while the approved plan identity remains stable; material or unproved scope stays pending. | Integration | `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` | 2 |
| Existing scan-diff modes retain their exit codes and output. | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 2 |
| Approval mode rejects mixed legacy selectors. | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 2 |
| Patterns matching review records follow Q5's confirmed storage policy and settled up-front approval timing without silent exclusions or conflating plan approval with snapshots. | Integration | `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` | 2 |
| Only the verified original human answer bound to the specific immutable planned protected-file change approves it, including manager relays. | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| Protected-file edits in held/local runs, delegated work and later fix loops require that approval before dispatch; in-scope continuation needs no further answer. | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| Custom protected paths require the same up-front plan approval as CI and preserve it through in-scope fixes, retries and publication. | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| Headless, assumed and standing-grant answers cannot approve a protected review. | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| Revert and stop remain distinct engine routes. | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| An interrupted protected review remains open and resumable outside the build loop. | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 3 |
| Ordinary decision pauses retain their existing behavior. | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 3 |
| Settled ordinary decisions cannot hide a pending protected review. | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 3 |
| Real start/resume commands reopen persisted build/debug/ship reviews and emit their identity, evidence and return operation after interruption or a DONE publication step. | Integration | `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` | 3 |
| Revert restores only reviewed files and preserves unrelated work. | Integration | `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` | 4 |
| A changed review snapshot refuses revert until reviewed again. | Integration | `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` | 4 |
| Approval, stop and resume leave durable records and prevent publication while unresolved, including restart after close without repeated close effects or lost final-return data. | Integration | `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` | 4 |
| A real local bare remote receives no unapproved or out-of-scope protected-file work; an approved plan continues through changed bytes/base without another answer. | Integration | `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` | 4 |
| PR creation and merge transport are not invoked before the local approval check passes, including MCP fallback. | Integration | `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` | 4 |
| Handover's no-open-PR abort push and shared-checkout flush remain paused without approval, even for protected bookkeeping paths. | Integration | `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` | 4 |
| Replay, ship close and refused-push PR fallback check actual candidate scope and fresh target before each write, preserving in-scope approval through moved-base retries and detecting foreign material changes. | Integration | `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` | 4 |
| Build/debug check before every protected-file edit dispatch, including held/local and later fixes, and before publication or landing. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| Ship checks before delegated protected-file editing and every publication/landing/retry/conflict route without repeating in-scope approval. | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 4 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

<!-- prettier-ignore -->
| Item | Proposed contract | Impact |
| --- | --- | --- |
| Shared setting | `bkit.workflows.approvalPaths`, subject to Q1/Q2 | Additive consumer setting; CI remains protected when absent or empty. No install migration. |
| Scanner approval selector | New `scan-diff --approval`, plus active workflow/status, review and narrow revert inputs | Existing scan selectors and their exit polarity stay intact. Register every added flag in the command specification and generated CLI catalog. |
| Decision kind | `PROTECTED_DIFF` with specific-plan approval, separate snapshot-bound revert and stop | Original-human provenance is required; ordinary pause behavior remains unchanged. |
| Approval identity | Immutable planned-change identifier/version and verified original human answer | Stable through in-scope bytes/base changes; materially different protected-file scope requires a new planned-change answer. |
| Candidate/revert identity | Resolved base plus exact protected change digest, separate from approval identity | Used for evidence freshness and safe revert, never as an automatic reason to ask again about approved in-scope protected-file work. |
| Protected-file edit timing | Settled owner answers: approve the specific planned change before its first edit for CI and every additional configured protected path | Applies to held/local, delegated and later fix work; one approval carries through in-scope implementation, verification, retries and publication. |
| New integration suite | `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` | Colocated cross-command boundary tests; no public API or module rename. |

No database, published symbol signature or workflow step key is removed or renamed. Existing automated runs with protected changes now wait at a durable review rather than publishing; this is the intentional behavior change.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section. Unanswered choices stop Gate 1.

**Settled owner answers (former Q3 and additional-path timing):** Ask about the specific planned change before editing every explicitly protected file, including CI and additional configured paths. Once the original human approves it, continue implementation, verification, retries and publication within that scope without another approval. A materially different protected-file change needs its own answer. These timing choices are answered; Q1/Q2/Q4/Q5 remain open for one-at-a-time owner discussion.

- **Q1 — Where should projects list their extra protected files?** The owner chooses a shared policy or a separate setting for each workflow; this does not choose their approval timing.
  - A) One shared list — every publishing workflow uses the same policy and projects configure it once.
  - B) A separate list for each workflow — projects can vary the policy, but lists can drift.
  - Recommended: A) One shared list — all three workflows must enforce the same protection. Proposed name: `bkit.workflows.approvalPaths`, read by `readBkitConfig` in `.bkit/core/engine/shared/settings.ts`.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Q2 — How should patterns be written?** The owner chooses the scanner's existing regular-expression convention or shell-style wildcards.
  - A) Regular expressions on repository-relative paths — reuse the existing scanner directly and document literal directory matching.
  - B) Git path patterns — match other project settings, but add a second pattern interpretation to the scanner.
  - Recommended: A) Regular expressions — the current scanner already accepts them. The proposed mandatory CI pattern is `^\.github/workflows/`; additional entries are validated strings, deduplicated and matched against exact repository-relative Git paths. The mandatory CI entry cannot be removed with an empty list.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Q4 — How should a review found after close return to the same run?** The owner chooses how to retain the publication operation while keeping close effects and the saved final answer intact.
  - A) Keep a publication continuation active through close preparation — resume follows an active operation, but close must separate preparation from final completion.
  - B) Recover the ended run's pending publication operation — close retains its existing completion order, but start and resume must recognize this specific ended-run continuation.
  - Recommended: B) Recover the pending operation — build and debug already close before their final push, so this preserves that order while explicitly recovering its review. Task 3 updates the existing lifecycle owners and Task 4 verifies once-only close behavior.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Q5 — What should happen when protected paths include review records?** Their edits require the same up-front planned approval, independent of record bytes. The owner chooses durable evidence placement without silently excluding configured paths.
  - A) Store pending review and answer evidence outside the tracked candidate — every configured path stays protected, but restart must recover the private durable evidence without adding it to the outgoing diff.
  - B) Keep tracked evidence and pause with a diagnostic until the owner explicitly changes the policy or record location — keeps the current storage home, but a broad policy cannot complete publication automatically.
  - Recommended: A) Store pending evidence outside the tracked candidate — this separates operational records from the candidate without exempting configured files. Reuse existing private outbox storage and apply the settled up-front planned approval to any configured paths still edited. The owner must confirm this storage change before construction.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Assumption:** Approval is mandatory before editing any explicitly protected path and scope must still hold at publication, independent of optional loop `ask` settings → treating it as an ordinary recommendation permits unauthorized protected-file work.
- **Assumption:** Configured patterns add to the mandatory CI floor and both base/candidate policies apply → allowing configuration to erase protection could bypass the owner's scope requirement.
- **Assumption:** Original-human evidence and explicit intent boundaries can be retained and checked across delegation/resume → missing provenance or ambiguous scope must stay pending, not become a blanket grant.
- **Assumption:** Candidate identity serves evidence freshness and snapshot-bound revert, separately from plan approval → conflating them either repeats approval for ordinary retries or overwrites unrelated work.
- **Assumption:** Revert restores only an explicitly reviewed current snapshot to its stated base → treating planned-change approval as a revert grant could discard newer or unrelated work. A changed revert snapshot requires its own fresh revert answer, not renewed plan approval.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Approach | Recommendation | Reason |
| --- | --- | --- |
| Extend the existing scanner, settings reader and durable pause. | Use, subject to Gate 1 choices. | Reuses the existing Git and decision contracts, prints deterministic routes and survives interruption. |
| Add another instruction telling the agent to wait. | Reject. | Leaves pre-edit authorization and the resume point unstructured. |
| Add a host-specific edit hook. | Reject for this issue. | Does not cover every edit path or already committed incoming work and duplicates the publication decision across hosts. |
| Treat protected changes as a failing test or abort. | Reject. | Contradicts the requested approve, revert and stop outcomes. |
| Use ordinary assumed acceptance. | Reject for protected review. | Existing optional loop policy permits it, but protected-file plans require the original human's answer. Keep ordinary decision behavior unchanged. |
| Require fresh protected-file approval whenever bytes or the base change. | Reject. | Repeats the owner's already granted planned-change approval during ordinary implementation and retries. |
| Automatically declare arbitrary YAML changes equivalent. | Reject. | Semantic scope requires concrete evidence and honest review; incomplete or ambiguous mapping remains pending. |

## Out of Scope

None. The issue has no Out of Scope section, and this plan introduces no Exempt item or deferral. Overlapping independent work remains a candidate below rather than becoming a runbook task.

## Suggested Scope Expansion

Candidates require a separate owner scope decision; none is included in this runbook. Existing ledger entries remain unchanged.

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Broader workflow gates and audit findings | Open #1082 and #1012 | Workflow review surfaces | Keep separate; only the specific protected-diff behavior from #1155 is assigned. |
| Empty or malformed ordinary pauses can appear settled on resume | `docs/deferrals.jsonl`, `958-agents-orchestrator-write-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-183` | Shared pause reader | Keep deferred; the new protected kind must validate its own evidence and unanswered state without widening this plan to every ordinary pause. |
| Resuming a settled pause can ask an empty question | `docs/deferrals.jsonl`, `903-build-owner-s-challenge-low-bkit-core-workflows-bkit-build-md-196` | Existing Decision Pause entry | Keep separate; verify new protected review has no empty-question route. |
| Owner fix-task answers retain headless attribution | `docs/failures.jsonl`, `decisions-fix-task-keeps-headless-answerer` | Decision answer records | Keep separate; the new protected route refuses headless approval and does not use Fix now. |
| Ship Stop mixes handover and lock release errors | `docs/failures.jsonl`, `ship-stop-handover-and-lock-release-in-one-block` | Existing ship stop handling | Keep separate; protected Stop must suspend locally through its own explicit route and cannot copy the faulty block. |
| Guard retry review by management | `docs/deferrals.jsonl`, `1143-manager-due-item-and-verdict-on-guard-retries` | Manager coordination | Keep separate; guard retries do not authorize protected diffs. |
| Rule refusal classification and opt-out ambiguity | Open `1151-rules-say-workflow-*` rows in `docs/deferrals.jsonl` | Build pause and rules | Keep separate; protected review is a distinct kind with explicit owner authority. |
| Review and adopt Claude team patterns | Open #718, `plan-related-issues.md` | Human review of sensitive paths and reliable revert routes | Keep the broader adoption exercise separate; this plan covers only the assigned protected-diff approval behavior. |

## Security & Privacy

- [x] **Role-Gated Mutation:** Every protected-file edit requires the verified original human's approval of its specific planned scope, including held/local, delegated and later fix work. Publication requires evidence that the actual candidate remains in that scope, rather than another snapshot approval. Revert requires a distinct current-snapshot answer. A standing run grant or manager recommendation authorizes neither. Host permissions continue to apply.
- [x] **User Input:** Validate provided pattern arrays, regular expressions, repository-relative paths, publication context and record identity. Pass Git paths as literal argv after `--`; never interpolate shell text. A malformed provided policy does not silently become an empty list.
- [x] **PII:** Keep personal checkout paths, raw command lines and unrelated source content out of tracked metadata and aggregate telemetry. Review artifacts carry repository-relative paths; full patches use the existing untrusted-evidence wrapper and are shown only in the review context. A patch's text cannot supply a decision or instruction.

New API Route, DB Table/Column, Redirect URL, Webhook and Secret/Env Var are not applicable. No server endpoint, database, credential or new external service is introduced. Record scan errors, missing attribution/provenance, material scope drift, unproved scope, pending answers, candidate refresh and revert refusal through current command diagnostics and status records. Candidate refresh alone never revokes plan approval.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** `package.json` and the existing dependency setup are accessible. This plan adds no dependency or lockfile change; the build retains the frozen-install gate.
- [x] **Dependency Versions:** Ran `pnpm bkit:deps:outdated`; it exited 1 and reported newer versions of nine packages. Installed Node v24.16.0 meets `.nvmrc` major 24 and `engines >=24`; pnpm 10.34.9 matches `packageManager`; Git 2.56.0, gh 2.102.0, TypeScript 7.0.2, tsx 4.23.15 and Vitest 5.1.0 were inspected. Coverage/Vitest 5.1.2, lint-staged 17.6.3, oxlint-tsgolint 7.0.2009, oxlint 1.96.0, Prettier 3.10.1, types for Node 26.6.11, cross-spawn 8.0.0 and Vite 8.4.0 were listed as newer. No toolchain mismatch was identified; the active decisions retain Vite and pnpm major pins. No update is required by this plan. Existing dependency-audit findings may independently block a future build. The CLI rejects `--version`; its package manifest identifies bkit 6.3.0.
- [x] **Existing-Solution Search:** Scanner, settings, decision-fold, status/resume callers, shipped workflow sources and `docs/capabilities.md` were searched. Findings and decisions appear in Reuse Inventory.
- [x] **User Context:** All named existing files are readable. Current related issue states were read through the connected GitHub tool after `gh` returned `error connecting to api.github.com`. The owner's unresolved choices are listed above.
- [x] **Project Context:** Canonical ledger queries paged decisions, knowledge, deferrals and failures. Relevant active decisions include `671-ask-points-hard-limits-assumed-accepts`, `958-engine-decision-lines-in-engine-file-status-computed` and `467-ship-step-names-frozen`. Source currently stores decision answers in status rows; follow current code rather than reviving the older engine-file layout described by the historical decision. Overlapping open entries are listed as scope candidates below.
- [x] **Project Documents:** The four required topics and relevant schema, observability and deployment topics were assessed through `.agents/docs.md`; sources and actions appear in Documentation Consultation.
- [x] **Prerequisite Plans:** None. Referenced #1151 and #1143 are closed and their current installed behavior was inspected. Integrate with that behavior; no waiting dependency remains.

The planning run has no machine test slot and ran no tests. These checks establish planning evidence, not a passing implementation gate.

### Conditional

- [x] **Secrets & Env Vars:** Not applicable; no credential, environment variable or service account is introduced.
- [x] **Schema State:** Confirmed `docs/data-schema.md` § Checkout records; durable state uses existing file records, with no database or migration.
- [x] **Architecture & UI:** CLI and payload ownership follow `docs/architecture.md`. No UI, browser or device surface changes.
- [x] **Observability:** Structured command routes, diagnostics and existing pause/status records follow `docs/observability.md`; no new log service or audit table.
- [x] **Deployments & Setup:** Consulted `docs/deployments.md`; protect pre-push, PR and landing operations without modifying protected-file workflow files or setup.
- [x] **Notifications:** Not applicable; this is a workflow question, with no product alert or toast. The document index has no separate notification document.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the owner ticks its confirmation above.
- [ ] **Breaking Changes confirmed:** the owner ticks its confirmation below.
- [ ] **Open Questions confirmed:** the owner resolves Q1/Q2/Q4/Q5 and the assumptions one question at a time; planned-change approval timing for CI and custom protected paths is answered above.
- [x] **Security & Privacy checked:** applicable protections and their implementation obligations are recorded below.
- [x] **Reuse Inventory complete:** each introduced capability names searched candidates and a decision.
- [x] **Reuse reasons:** the one new test file has an explicit no-candidate reason.
- [ ] **Gate 1 — Verified:** all human confirmations, Core items and applicable Conditional items are checked. Q1/Q2/Q4/Q5 remain unanswered; the settled protected-file timing answers do not authorize construction or tick any owner confirmation.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | System context; Package boundaries; Knowledge / Decisions JSONL Ledgers; review round 1 and owner CI timing correction | Partial | Reuse decision/scanner owners for pre-edit plan approval and candidate scope checks; retain owner choices Q4/Q5 for lifecycle/storage; timing is settled for CI and custom protected paths. Tasks 2–4. |
| Technology | `docs/technology.md` | Yes | Stack; Build & Output; Conventions; re-consulted for review round 1 | Covered | Use existing TypeScript, Node Git and Vitest facilities; preserve shared helper contracts and keep workflow edits word-neutral. Tasks 2–5. |
| Security | `docs/security.md` | Yes | Trust boundaries; Authorization; Input validation; Untrusted Content & Prompt Injection; Shell Injection; review round 1 and owner CI timing correction | Covered | Verify original-human approval before protected-file edit dispatch and scope evidence before publication; a changed snapshot is not revoked approval. Keep unproved scope pending and never silently exclude configured paths. Tasks 1–4. |
| Testing | `docs/testing.md` | Yes | Tiers this project has; Where tests live; Test data; Which tier does a behaviour need?; Integration; review round 1 and owner CI timing correction | Covered | Preserve Unit audits and real CLI/Git boundaries; prove pre-edit ordering, approval continuity through byte/base changes, material drift and ambiguous evidence, plus snapshot-bound revert. Tasks 2–4. |
| Data schema | `docs/data-schema.md` | Yes, file records | Checkout records; Private outbox records; review round 1 and owner CI timing correction | Partial | Separate immutable planned-scope approval and human provenance from candidate/revert snapshots and continuation; Q5 chooses evidence placement; pre-edit timing is settled for every protected path. Tasks 2, 3 and 5. |
| Observability | `docs/observability.md` | Yes | Signals; Correlation; Error tracking; review round 1 and owner CI timing correction | Covered | Emit plan approval, original-human reference, scope mapping, candidate refresh and saved operation; distinguish material drift, unproved scope and stale revert. Tasks 3–5. |
| Deployments | `docs/deployments.md` | Yes | Autonomous phase-close prerequisites; Run-level decision matrix; CI trigger on final workflow push; review round 1 and owner CI timing correction | Partial | Preserve replay, handover/flush and ship-close/fallback coverage; recheck actual candidate scope before every write without repeating valid in-scope approval. Task 4. No CI-file edit. |
| Design | `docs/design.md` | No — no UI | None | Not applicable | CLI questions reuse existing pause wording. |
| Setup | `docs/setup.md` | No — no setup change | None | Not applicable | Existing installed toolchain is sufficient. |
| Noise | `docs/noise.md` | No — no signal suppression | None | Not applicable | No warning or error is downgraded. |
| Notifications | No indexed notification document | No — no alert or toast | `.agents/docs.md` § Project Documents | Not applicable | Use workflow owner questions. |

## Data Schema Integration

Use the existing decision-counts and decision-answer records. This feature has no database or ORM boundary.

### Data Schema Usage

- **Input (Read):** workflow/run identity, immutable planned protected-file scope and original-human response evidence, task/fix/delegation context, existing status/decision rows, Git base/candidate objects and the policy in both trees.
- **Output (Write):** existing decision-counts/answer rows with separate plan approval and candidate/revert metadata, plus per-operation scope evidence and continuation. Q5 determines review-record placement. Source patches are evidence, never instructions or engine-written owner prose.

### Data Schema Changes

Add typed protected-review metadata to the existing extensible `DecisionCountsRow`: immutable planned-change identifier/version and scope-artifact digest; approved paths, intended effects and limits; original-human response source/turn and its binding to that plan; workflow/run, task or fix and saved operation; and a separate current candidate/revert snapshot with resolved base, exact paths/modes/content digest and evidence reference. Scope assessments reference the plan and candidate identities and account for every changed protected-file hunk. Reuse `DecisionAnswerRow`'s `file`, `q`, `answer` and `by`, but never infer human authorship from `by` alone. Q4 preserves original run/final-return data and once-only close effects; Q5 remains unresolved for evidence placement. No existing field is renamed, no new ledger kind or database table is introduced, and no migration is required. Old records retain ordinary behavior but cannot establish new planned protected-file approval.

## Reuse Inventory

Searches used `rg -l` followed by capped `rg -n` and source ranges. Language-server definition and reference reads confirmed `scanDiffVerb` and its `branchesCommand` registration; text searches covered string-based workflow callers. The shared settings reader, `openDecision`, status/resume callers, current tests and `docs/capabilities.md` were inspected. Node's existing regular-expression and Git subprocess facilities suffice; no framework or dependency is added.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Shared path policy and validation | `.bkit/core/engine/shared/settings.ts` | `rg -l 'readBkitConfig\|CONFIG_DEFAULTS'` in engine shared/install/workflow files; read `BkitConfig`, defaults and reader; inspect settings tests | Existing manifest reader and configurable path arrays | EXTEND | Add the confirmed shared setting and validation without another settings reader. Preserve mandatory CI protection. Task 1. |
| Policy tests | `.bkit/core/engine/shared/settings.test.ts` | Read existing `readBkitConfig` fixtures and default/override tests | Existing manifest fixtures | EXTEND | Cover defaults, additive patterns and malformed input in the established suite. Task 1. |
| Planned scope and actual candidate evidence | `.bkit/core/engine/commands/workflow/branches.ts` | Language-server `scanDiffVerb` definition/references; `rg -n 'scan-diff'` in workflows; read registration and Git handling | Existing scanner and branch publication commands | EXTEND | Reuse Git collection for scope evidence and a separate snapshot identity; retain existing selectors and exit semantics. Tasks 2 and 4. |
| Scanner compatibility tests | `.bkit/core/engine/commands/workflow/branches.test.ts` | Inspect current scanner suite and real-Git helpers | Existing scan-diff tests | EXTEND | Keep current callers' output and polarity intact. Task 2. |
| Durable original-human approval and pre-edit authorization | `.bkit/core/engine/commands/workflow/decisions.ts` | `rg -l 'Decision Pause\|decision'` in workflow commands; inspect counts/apply imports and current record contracts | Existing counts/check/apply/answers verbs | EXTEND | Bind the human answer to the immutable planned scope, authorize protected-file edit dispatch and retain approval across in-scope retries rather than adding a parallel store. Task 3. |
| Protected pause parsing and resume | `.bkit/core/engine/commands/workflow/open-decision.ts` | Read `OpenDecision`, `BARE_COUNT_QUESTIONS`, `unwrittenPause`, `openDecision`; inspect status/workflow resume callers | Existing workflow-specific decision filenames and folded status rows | EXTEND | Carry protected metadata and retain unresolved reviews across build, debug and ship. Task 3. |
| Decision record typing | `.bkit/core/engine/ledgers/status.ts` | Read `DecisionCountsRow` and `DecisionAnswerRow`, including extensible payloads | Existing status row types | EXTEND | Type the additive review payload in its existing owner. Task 3. |
| Publication resume consumers and close/handover lifecycle | `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/workflows.ts` | `rg -l 'pushToDev\|handoverVerb\|workflow-done\|openDecision\|gateRerun'` in named command owners, capped matches and ranges covering status resume, start, close, handover and fallback | Existing persisted run lookup, close data and publication callers; `docs/capabilities.md` and current status/outbox practice | EXTEND | Update actual consumers to emit protected metadata and recover Q4's confirmed continuation; carry review routes through handover and ship close without replacing existing lifecycle owners. Tasks 3 and 4. |
| Prepared replay and landing publication | `.bkit/core/engine/commands/land.ts` | Same narrow `pushToDev` text search, symbol declaration and implementation range; inspect fresh-base, build, gate, push and retry order | Existing `pushToDev`, Git helpers and local landing gates; no framework needed | EXTEND | Check the built candidate and resolved target immediately before each write; preserve other callers' argument/result contracts. Task 4. |
| Decision and pause tests | `.bkit/core/engine/commands/workflow/decisions.test.ts`, `.bkit/core/engine/commands/workflow/open-decision.test.ts` | Read both suites' fixtures and existing owner/headless answer cases | Current decision fixtures | EXTEND | Test owner-only approval and unchanged ordinary pauses. Task 3. |
| PR publication backstop | `.bkit/core/engine/commands/workflow/prs.ts` | Read command imports, open/merge registrations and test transport harness | Existing PR command layer | EXTEND | Require current candidate scope evidence tied to the existing planned-change approval before transport or MCP fallback; no repeated in-scope approval. Task 4. |
| Workflow wiring | `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/workflows/bkit-ship.md` | `rg -n 'Decision Pause\|branches push\|prs open\|scan-diff'`; read pause and push/resume routes | Existing publication blocks, build pause and debug/ship owner stops | EXTEND | Route through the common engine result and retain existing step identities. Task 4. |
| Workflow contract tests | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | Inspect workflow readers, provider transforms and ship step invariants | Existing shipped-text audit suites | EXTEND | Check the actual publication blocks and transformed hosts rather than pinning explanatory wording. Task 4. |
| Real Git and persisted-review boundary tests | `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` | `rg --files` in workflow commands; inspect branches, decisions, status and PR test harnesses; independent `rg -l` search for `scan-diff` and `Decision Pause` | Existing unit suites cover individual scanner/decision operations; none exercises a complete protected-review publication/revert lifecycle | NEW | Reason (a): no integration test owns this multi-command lifecycle. Keep the new test colocated with workflow commands per architecture. Tasks 2, 3 and 4. |
| Owner rule, catalogs and project docs | `.bkit/instructions.md`, `.bkit/core/.agents/rules.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `docs/data-schema.md`, `docs/security.md`, `docs/observability.md`, `docs/testing.md` | Inspect existing CI-edits clause, source rule, catalogs, index and consulted topic sections | Existing canonical clause and documentation homes | EXTEND | Extend that home to planned-change approval for CI and configured paths, and render its copies. No parallel policy document. Tasks 4 and 5. |

## Architecture & Component Changes

Extend the CLI and shipped workflow payload. No new production module, runtime or library is required. All command flags below are proposed additions implemented by this plan, not commands available in the current CLI.

**Ledger rows:** `1155-protected-diff-review-engine-routes`, `1155-ci-diff-needs-specific-owner-approval`

### Database Migrations

None.

### Approval and scope evidence

- Before a mutating protected-file task, fix, conflict-resolution operation or delegation, prepare an immutable planned-change artifact naming repository-relative protected files, intended additions/removals, behavioral effects, allowed implementation latitude and explicit limits. For CI, identify affected workflows/jobs/steps; for custom paths, name the corresponding actual behavior and limits. Include task/finding, reason and recommendation. Vague permission to edit protected files is not a specific plan. If tracked evidence writes are protected too, include them in the proposed scope and keep pending records outside those paths until their edits are approved, subject to Q5's storage answer.
- Bind the owner's original human response to that artifact's identifier/version and the actual question shown. Retain the source human turn or terminal response and verifiable evidence of its linkage in the permitted private evidence store; tracked metadata carries a non-personal reference. A manager relay verifies the original response and binding. An author flag, digest, agent-authored summary or standing grant alone cannot establish approval.
- The pre-edit decision check requires this verified approval and the declared protected-file operation within its scope before dispatching any writer, even when publication is disabled. Pass the plan identifier and limits to delegates and later fixes; resume reads the same approval. New material work is proposed and answered before its first protected-file edit.
- For each actual candidate, collect the complete protected-file diff against the resolved target and map every changed path/hunk to a specific approved intent/limit. Record the responsible agent's concrete explanation of the before/after behavior, changed-base/replay/conflict effects and relevant validation evidence. Both trees' policy union still selects protected paths. The engine checks references, identities, coverage and unresolved assessments; it does not pretend to prove semantic equivalence for arbitrary YAML. The responsible agent must leave an unsupported or ambiguous assessment pending.
- A change is materially different when it adds a protected-file target or operation outside the approved plan, or changes the described behavior or a security boundary beyond its stated limits. For CI, assess triggers, permissions, secrets, environments, runners, actions and commands against the approved intent; for custom files, assess their actual behavior against the same explicit plan limits. No field change is automatically equivalent or automatically new scope. A mapped implementation detail or base refresh within those limits retains approval. An unexplained hunk or disputed materiality remains pending for the owner; complete evidence of ordinary in-scope work requires no further answer.
- Keep plan approval identity separate from the current base/content snapshot. Refresh scope evidence after bytes, base, policy or replay changes without revoking that approval solely for a changed digest. Revert alone requires an explicit answer for the exact current snapshot, checks it again before restoring, and refuses changed snapshots without overwriting newer or unrelated work.
- Apply the settled one-time planned approval before editing every explicitly protected path, including custom patterns. Q5 decides record placement without implicit exclusions; Q1/Q2/Q4/Q5 remain Gate 1 choices.

### Components

#### [MODIFY] `.bkit/core/engine/shared/settings.ts`

- **Existence Check:** The existing shared reader and defaults were opened.
- Add the Q1/Q2-confirmed shared policy, proposed as `bkit.workflows.approvalPaths`, with the mandatory CI floor. A project adds patterns once; a missing setting takes the floor. Reject malformed provided entries at the review boundary, including an unreadable manifest, rather than silently dropping policy. Preserve the current reader's behavior for unrelated callers.

#### [MODIFY] `.bkit/core/engine/commands/workflow/branches.ts`

- **Existence Check:** `scanDiffVerb`, its registration and existing branch helpers were opened.
- Add an approval selector, proposed as `scan-diff --approval`, mutually exclusive with existing selectors, with explicit pre-edit/candidate/revert context and planned-scope references. Pre-edit uses intended protected paths and scope rather than requiring an already edited candidate; read the resolved base and current tree policies before dispatch, and both actual compared trees at publication. Reuse Git collection and NUL-delimited parsing. Existing selectors and exit polarity remain unchanged.
- The approval mode receives explicit workflow/status, publication-operation and publication-base context, including Q4's continuation after close. Compare the actual prepared candidate and resolved publication-base trees, not merely the newest task or fix round. In-place debug uses the starting snapshot to select run commits, then reviews the replay result against its freshly fetched target, excluding foreign local commits not replayed. On feature publication use the actual target; on ship re-evaluate after integration, conflict resolution or head movement. Revert restores against that reviewed target, never an unrelated starting checkout.
- For this publication, read the policy from both the resolved base tree and the prepared candidate tree. Match both sides of each change against the union of their protected paths plus the mandatory CI floor. After adoption, later comparisons use their own base and candidate policies. An unreadable policy blocks publication. Include additions, deletions, renames, modes and binary identities. Scan both rename paths by using the existing no-renames representation. Use exact Git-relative names and literal argv. A protected uncommitted change or unreadable base prevents issuing a publishable snapshot.
- Emit `route`, operation and scope evidence. No planned or actual protected path returns `continue` without an artifact or question. Every protected path requires a verified planned-scope approval before editing; a protected hit with that approval and complete in-scope candidate evidence continues without another question. Missing/material/ambiguous scope returns `pause` with planned paths/effects or the actual full patch, candidate/base identity, attribution and saved operation. Unavailable attribution is explicit and cannot prove protected-file scope. Reuse current pause numbering and files.
- Add the narrow revert action to the same owner: require an explicit recorded Revert for the matching snapshot, reject changed files, restore only reviewed changes from the publication base and keep unrelated staged, unstaged and committed changes. Never reset the branch or remove an entire task's work.
- Refresh candidate evidence and recheck its approved scope before publication and every changed-base/candidate retry. Missing verified approval or material/unproved scope pauses before Git push; a changed snapshot alone does not. Scan failures produce no clean result.
- Apply Q5's confirmed record placement without omissions, with up-front planned approval for every protected path; do not bind the Protected-file plan approval itself to record bytes.

#### [MODIFY] `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/engine/commands/workflow/open-decision.ts`, `.bkit/core/engine/ledgers/status.ts`

- **Existence Check:** Current decision counts, answer types, pause parsing and resume readers were opened.
- Add typed plan-approval, original-human provenance and separate candidate/revert metadata to the existing protected kind. Show approve planned change, stop and snapshot-bound revert with their actual effects. Approval is not an ordinary Accept that may be assumed.
- Implement the evidence contract above through existing decision commands. Verify the original human answer bound to the displayed plan before `decisions apply --by=owner` can authorize it; the flag and digest alone are insufficient. A manager presents planned paths, effects, limits, reason and recommendation and relays the verified answer. Missing provenance stays pending. Manager recommendation, `ask: false`, headless mode, a standing grant, skip, deferred acceptance and loop allowances cannot grant protected-file authority.
- Return `continue`, `pause`, `revert` and `stop` for the saved pre-edit/publication operation. Carry approved intent across in-scope implementation/verification/retries and publication; material or unproved scope stays pending. Stop suspends durably. Revert validates its separate current snapshot and returns through affected verification before publication.
- `openDecision` already accepts a workflow name. Extend that reader and its bare-question validation for the protected kind rather than adding a separate store or changing ship step keys. `workflows start` and `status resume` must return the same persisted pending review through their current callers. Existing ordinary pause rules remain intact.

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** Status resume's active-only lookup, start's `IN_PROGRESS` selection, `closeWorkflow`, handover's direct abort push and ship close/fallback ranges were read for round 1.
- Task 3 implements Q4's confirmed continuation in real start/resume consumers. Return planned-scope/approval/provenance references, separate candidate snapshot, unresolved scope and saved pre-edit/publication operation for build/debug/ship, including interrupted questions and DONE publication steps. Continuations remain discoverable after `workflow-done` and session cleanup, retain final-return data and prevent repeated close effects.
- Task 4 carries the review context and pause result through `handover --push`, shared-checkout handover/flush, ship closing publication and refused-push PR fallback. A protected pause is not `EXIT_PUSH_FAILED` or a Failure Path trigger. A logs-only candidate can match configured policy. Recheck before every push, PR create and merge, including direct fallback transports.

#### [MODIFY] `.bkit/core/engine/commands/land.ts`

- **Existence Check:** `pushToDev`'s freshly fetched base, constructed candidate, local gate and immediate push were read for round 1.
- Task 4 passes plan approval and scope-evidence context from debug, handover/flush and ship-close through the existing helper. Check the actual prepared candidate against its target before every transport/fallback; changed-base retries refresh evidence and preserve in-scope approval. Material or unproved scope pauses. Preserve other callers' contracts and existing gates.

#### [MODIFY] `.bkit/core/engine/commands/workflow/prs.ts`

- **Existence Check:** PR open/merge registrations, transport imports and tests were opened.
- Require the same verified planned-change approval and current candidate scope evidence before PR create/merge or mutating MCP fallback. Carry plan/candidate/base context through existing inputs; do not demand fresh approval for a changed in-scope snapshot. Read-only probes remain unchanged; no provider API is added.

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/workflows/bkit-ship.md`

- **Existence Check:** Publication callers and the build pause were opened.
- Build checks planned scope before every implementation/delegation/fix dispatch that can edit CI or any custom protected path, even held/local builds. Pass the approved plan to every writer. Check actual candidate scope before PR/publication/local landing.
- Debug Step 5 checks the planned regression-test edits before dispatching `@bkit-debug-failure-reproduce`. If the target is unknown, authorize discovery only. If discovery reveals a protected test or a materially different target or effect, the writer returns the proposal before its first such write. Save the reproduction operation, resume it with verified approval for that scope, and reuse that approval on an in-scope retry. Debug also checks before remediation and later fixes, then actual candidate scope before summary/close pushes, PR creation and in-place shared-branch publication. Include inherited committed changes against the actual target; unapproved incoming protected-file work stays pending for specific adoption approval.
- Ship checks before any protected-file editing delegation or conflict-resolution operation, then before feature pushes, absent-PR creation and final landing. Refresh evidence after regeneration/replay/base changes and continue in-scope work under its existing approval. Already-landed routes invent no outgoing review but still check before any new protected-file edit.
- Reuse Decision Pause question/answer/resume mechanics with workflow-neutral protected routing. Never send matched paths, unanswered review, revert or stop to the Failure Path. A manager may relay the original human's approval for CI or custom protected paths; its recommendation supplies no authority.
- Preserve existing step keys and gate policy. Resume an open pre-edit or publication question before proceeding from a DONE step; approved intent survives ordinary retries. After separately authorized revert, rerun affected checks and scope scanning. Every writer handoff, publication block and MCP fallback follows the engine route. Custom protected paths use the same up-front approval timing as CI.
- Keep the workflow folder's exact word total unchanged while merging these instructions, as required by the active text-ceiling knowledge entry. Check `node scripts/gate/bkit-text-ceiling.mjs check` after edits and instruction synchronization; both growth and shrinkage fail. An alternative ceiling/process change requires the owner before construction.

#### [MODIFY] Existing test suites named in Derived Test Matrix

Extend the named suites alongside their logic. No later task owns the tests for an earlier behavior change.

#### [NEW] `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts`

- **Reuse Check:** Reuse Inventory's real-boundary row, reason (a): no existing integration suite owns the cross-command review lifecycle.
- Use real temporary Git repositories, real status/decision artifacts and a local bare remote. Assert exact protected patch data, durable answers, file bytes, unrelated work and remote ref identities. Use the existing offline external-command fixture style only to prove whether PR transport was called; the local approval boundary itself is not mocked.

#### [MODIFY] Existing canonical rule, catalogs and project documentation named in Reuse Inventory

Extend the existing CI-edits clause with the settled policy for all protected files: approval of the specific planned change before editing, continued in-scope authority and a new question for material changes. Preserve original-human provenance, pending ambiguity and snapshot-bound revert. Describe settings, scope checks and saved routes in existing homes; render installed mirrors and `dist/` in the build phase.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None. Existing scanner, settings and pause owners are extended in place; no production artifact is replaced. Remove the unstructured CI wait from the existing rule/workflow wording when the confirmed structured route replaces it, without keeping a duplicate wait or deprecated policy path.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/instructions.md` and `.bkit/core/.agents/rules.md` | Synchronize planned-change approval before editing every protected path, original-human provenance, in-scope continuity, material-change questions and separate snapshot-bound revert; render all carriers. Task 4 owns policy wording. |
| `.bkit/core/.bkit/workflows.md` | Document pre-edit checks even for held/local/delegated/fix work, candidate scope checks, plan/candidate identities, headless behavior and saved routes; apply the same up-front timing to CI and custom protected paths. Keep all workflow rows current. |
| `.bkit/core/.bkit/cli.md` | Regenerate the scanner/decision/publication command contracts from registered flags and output fields. |
| `docs/data-schema.md` | Record immutable planned-scope approval/provenance separately from candidate/revert snapshots, scope mappings and saved operations; reflect Q5's storage answer once supplied. |
| `docs/security.md` | Record original-human approval before editing any protected path, scope continuity and pending materiality/ambiguity; preserve both-tree policy union and untrusted diff handling. |
| `docs/observability.md` | Distinguish plan approval, candidate refresh, material drift, unproved scope and stale revert; name current producers and resume evidence. |
| `docs/testing.md` | Register pre-edit ordering and scope-continuity coverage with the Git/review lifecycle suite, remote-ref/file-byte evidence and separate safe revert. |

No architecture placement, technology, cron, notification or document-index change is required. Reuse existing documented homes and generation paths.

## Rollback Strategy

Code-only — `git revert` of the implementation commits is sufficient. Rebuild and regenerate mirrors. Preserve review/status evidence; additive records need no migration. Without engine enforcement, the owner still approves specific planned protected-file work before editing and a human tracks scope continuity; rollback does not revive repeated approval of every changed snapshot. An empty list cannot disable CI protection. Reverting actual protected-file work is a different operation and still requires a current snapshot-bound answer.

## Agent Execution Runbook

One group contains five tasks and 25 planned tests, within the caps of five tasks/25 tests per group and ten tests/three test files per task. Task test counts are 3, 7, 6, 9 and 0; their test-file counts are 1, 2, 3, 3 and 0. Build in the order below. One PR for all work is fine; any intermediate commit or PR sequencing is advice, not a gate.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Planned protected-file approval before editing and scope checks through publication

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add the confirmed shared protected-path policy.
  - **READ:** `docs/architecture.md`: follow existing shared-module ownership.
  - **READ:** `docs/technology.md`: retain the installed TypeScript/Node stack and canonical sources.
  - **READ:** `docs/security.md`: validate policy input and preserve the CI approval floor.
  - **READ:** `docs/testing.md`: use the lowest sufficient tier and current fixtures.
  - **UPDATE:** `.bkit/core/engine/shared/settings.ts`: extend `BkitConfig`, `CONFIG_DEFAULTS` and `readBkitConfig` with Q1/Q2's confirmed setting and validation, retaining mandatory CI protection and exposing malformed provided policy to the review boundary without changing unrelated fallback behavior.
  - **UPDATE:** `.bkit/core/engine/shared/settings.test.ts`: cover the shared policy and fix default-shape assertions affected by the additive setting.
  - **DEPENDS ON:** None.
  - **DONE WHEN:** All three named policy tests pass; the validated policy retains CI protection and accepts project additions without workflow edits.
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/settings.test.ts` `retains CI protection and adds project approval patterns` fails on absent settings losing CI protection or project additions replacing it.
    - `.bkit/core/engine/shared/settings.test.ts` `does not remove CI protection for an empty approval list` fails on an empty list disabling required CI review.
    - `.bkit/core/engine/shared/settings.test.ts` `reports malformed approval patterns` fails on invalid entries silently producing a clean policy.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Extend the scanner with planned-scope and exact candidate evidence.
  - **READ:** `docs/architecture.md`: keep Git and scanner ownership in the existing command layer.
  - **READ:** `docs/technology.md`: use current subprocess facilities and no new dependency.
  - **READ:** `docs/security.md`: pass literal paths and treat patch content as untrusted evidence.
  - **READ:** `docs/testing.md`: exercise real temporary Git/filesystem boundaries.
  - **READ:** `docs/data-schema.md`: use the existing feature log and extensible decision records.
  - **READ:** `docs/observability.md`: return structured routes and explicit scan diagnostics.
  - **READ:** `docs/deployments.md`: compare the actual outgoing candidate and target context.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.ts`: register approval-mode pre-edit/candidate/revert context and immutable planned-scope references; read both trees' settings and match both old/new paths against their policy union plus the CI floor. Reuse Git collection for exact snapshots and per-hunk scope evidence, independent of approval identity. Apply Q5's confirmed record placement and settled up-front timing; reject unreadable, uncovered or ambiguous evidence without claiming arbitrary YAML equivalence. Preserve current selectors and exit meanings.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.test.ts`: retain and extend scanner compatibility checks.
  - **CREATE:** `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts`: real Git/status fixtures for the scanner lifecycle; Reuse Inventory reason (a), no existing integration owner for this multi-command boundary. Seed deletion and rename sources in the publication base before changing them, and assert removed patch content.
  - **DEPENDS ON:** 1.
  - **DONE WHEN:** All seven named tests pass; exact evidence covers real Git changes and both-tree policy union, no-match scanning creates no pause and errors never read as clean. Base/content changes refresh candidate identity without changing an approved plan identity; material/unproved scope stays pending. The `preserves existing scan-diff selectors and exit polarity` regression passes; deletion evidence contains base removal content and record overlaps follow confirmed Q5 without implicit exemptions.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` `continues without a review when no protected path changes` fails on an unrelated change creating an owner question or review artifact.
    - `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` `captures protected additions edits deletions and both rename sides` fails on either rename side, a full patch, a protected add/edit/delete or mandatory CI protection being missed when a custom deployment file moves and its policy changes in the same candidate; after adoption, assert the retired pattern alone no longer selects later changes. Seed deletion/rename sources in the base.
    - `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` `preserves binary identities and unusual filenames` fails on binary changes lacking object identity or paths being split or reinterpreted.
    - `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` `reports proved attribution or explicitly unavailable attribution` fails on missing origins being invented or proved task/finding evidence being omitted.
    - `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` `blocks unresolved bases and Git scan failures` fails on a failed scan producing a continue route.
    - `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` `refreshes candidate evidence while preserving approved planned scope` fails on base/content changes revoking in-scope plan approval, stale evidence being reused or material/ambiguous/unmapped protected changes continuing; include CI and custom-path cases plus Q5 record overlaps without exemptions or automatic semantic-equivalence claims.
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `rejects approval mode mixed with legacy selectors` fails on approval mode combined with a paths, marker, code or disabled-test selector being accepted or routed as an ordinary scan instead of reporting incompatible selectors.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Verify the human's planned protected-file approval before editing and preserve it through resume.
  - **READ:** `docs/architecture.md`: extend current decision owners and preserve caller boundaries.
  - **READ:** `docs/technology.md`: use existing TypeScript and persisted-file conventions.
  - **READ:** `docs/security.md`: enforce the actual owner's answer and keep diff text out of decision authority.
  - **READ:** `docs/testing.md`: cover decision logic and retain current ordinary-pause fixtures.
  - **READ:** `docs/data-schema.md`: add typed metadata to the existing status record, with no migration.
  - **READ:** `docs/observability.md`: preserve clear unanswered, approved, revert and stop outcomes.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.ts`: expose plan/approval/provenance references, current candidate snapshot, scope status and saved pre-edit/publication operation in real resume output, including Q4's continuation after close and a DONE publication step.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: update real start/resume lookup and close lifecycle for Q4's confirmed continuation; recover the original run and review after close or interruption, retain final-return data beyond session cleanup, and perform close effects only once instead of starting a replacement run.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: verify the original human answer bound to the displayed immutable planned scope, including a verified relay. Add the pre-edit authorization check for protected-file writers, delegation and later fixes even held/local; continue in-scope work under the same approval through verification/retries/publication, and pause material or unproved scope. Refuse headless, assumed or blanket grants. Keep snapshot-bound revert separate.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.ts`: recognize planned approval and saved pre-edit/publication operations for build/debug/ship; retain valid scope approval across resume while missing provenance, material/unproved scope and interrupted questions stay pending.
  - **UPDATE:** `DecisionCountsRow` in `.bkit/core/engine/ledgers/status.ts`: type immutable plan/approval/provenance, candidate/revert snapshots, scope mappings and continuation without changing ordinary records.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: cover owner authority and explicit routes, fixing affected existing cases.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.test.ts`: cover protected resume and coexistence with settled ordinary decisions; retain unchanged ordinary-pause regression fixtures.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts`: write and reopen real temporary status/review/answer records through the actual start and resume command consumers for all three workflows, including interrupted questions, closed-run continuation and DONE publication steps.
  - **DEPENDS ON:** 2.
  - **DONE WHEN:** All six named tests pass; verified original-human approval of the specific plan is required before first editing either CI or custom protected paths, including held/local/delegated/later-fix dispatch. In-scope bytes/base changes retain approval through publication, while material/unproved scope stays pending. Real start/resume returns the same plan approval/provenance and saved operation after interruption/close; final-return data survives and close effects occur once. Ordinary-pause regression and old-record fixtures pass; legacy records cannot grant planned protected-file authority.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `requires an explicit owner answer for a protected-path plan` fails on a CI or custom protected-path edit being authorized before the original human approves its specific displayed plan, including held/local/delegated/later-fix dispatch. Accept verified direct/relayed replies; keep another agent's answer, recommendation, unavailable human source or reply to another plan pending even with the owner flag and matching digest.
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `refuses headless assumed and standing-grant protected approval` fails on optional ask policy, a blanket run grant or assumed acceptance granting protected-file scope, or on requiring another answer for proved in-scope implementation/verification/retry/publication under an existing human plan approval; material or ambiguous scope stays pending.
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `returns distinct revert and stop routes for protected review` fails on stop/revert being treated as plan acceptance or workflow failure, or on a plan approval authorizing revert without its own current-snapshot answer.
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `resumes interrupted protected reviews for build debug and ship` fails on an unanswered or incompletely written review being skipped or settled after restart.
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `keeps protected review pending alongside settled ordinary decisions` fails on an ordinary settled answer or gate-rerun route hiding an unresolved protected review; write and reopen actual temporary review/status records.
    - `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` `returns persisted protected review identity and publication route from start and resume` fails on real build/debug/ship commands losing plan approval/provenance, separate candidate evidence or the pre-edit/publication operation after interruption, close or a DONE step, starting a replacement run, dispatching an unapproved writer or asking again for an in-scope resumed operation; reopen actual temporary records.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Enforce planned approval before protected-file editing, candidate scope at publication and narrow revert.
  - **READ:** `docs/architecture.md`: keep publication policy in engine owners and workflow routing in payload sources.
  - **READ:** `docs/technology.md`: update canonical sources and verify every transformed host.
  - **READ:** `docs/security.md`: enforce owner authority before transport, including fallback instructions.
  - **READ:** `docs/testing.md`: test real Git and persisted decisions, with offline transport fixtures only for call ordering.
  - **READ:** `docs/data-schema.md`: keep plan approval/provenance separate from candidate/revert identity and saved operations.
  - **READ:** `docs/observability.md`: log candidate refresh, material/unproved scope, missing provenance and revert refusal distinctly.
  - **READ:** `docs/deployments.md`: retain existing CI and branch policies while gating actual publication.
  - **READ:** `.bkit/authoring.md`: follow clause ownership, contract tracing and generated-mirror rules.
  - **READ:** `docs/knowledge.jsonl`: apply `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`; keep workflow edits word-neutral unless the owner first approves an alternative.
  - **READ:** `scripts/gate/bkit-text-ceiling.mjs`: use its exact word-total check after edits and synchronization; neither lowering nor raising a ceiling is implicit authorization.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.ts`: implement separately authorized current-snapshot revert; before every branch push/retry refresh actual candidate scope evidence against the original approved plan and both trees' policy union. Preserve in-scope approval through changed bytes/base; missing/material/unproved scope returns pause before side effects.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/prs.ts`: require verified plan approval plus current scope evidence before PR create/merge or mutating MCP fallback, without another answer for in-scope candidate changes.
  - **UPDATE:** `pushToDev` in `.bkit/core/engine/commands/land.ts`: check prepared replay/landing scope and fresh target before every transport/retry; retain the approved intent across in-scope base changes and pause material/unproved changes. Preserve helper caller contracts and local gates.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: carry review context through no-open-PR handover abort push, shared-checkout handover/flush, ship closing publication and refused-push PR fallback including direct push/create/merge; preserve pause rather than converting it to `EXIT_PUSH_FAILED`, and retain Q4's once-only close/final-return continuation.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: check planned protected-file approval before every implementation/delegation/later-fix dispatch even held/local; pass scope limits to writers and check candidate scope at publication/landing. Preserve durable resume and snapshot-bound revert.
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: guard the Step 5 reproduction dispatch as well as remediation/fix dispatch. Pass the protected-path policy and approved scope to the writer. On discovery of an uncovered protected regression test, return before writing, pause the same reproduction attempt and resume it only with the matching approval. Check protected-file edit dispatch and all summary/close/shared-branch/PR publications; continue approved in-scope retries without another answer and never route pending review as failure.
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: check planned scope before delegated protected-file edits/conflict resolution, and actual candidate scope before pushes, absent-PR creation, retries and landing. Preserve ship step keys and in-scope approval across integration/base changes.
  - **UPDATE:** `.bkit/instructions.md`: synchronize the settled owner wording for approval of the specific planned protected-file change before editing, continued in-scope authority, new material-change questions, original-human provenance and separate snapshot-bound revert, after `pnpm instructions:show` for each changed basename. Apply that same settled timing to every custom protected path.
  - **UPDATE:** `.bkit/core/.agents/rules.md`: synchronize the confirmed clause into its canonical rule carrier with the instruction tools; do not edit GitHub CI workflow files.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: keep changed workflow catalog rows and protected-review routing contracts current in the same task.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: verify pre-edit approval ordering in build/debug dispatch, including held/local/delegated/fix work, and publication scope checks in source/provider transforms.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: verify pre-edit protected-file delegation/conflict checks, publication scope ordering, continued in-scope approval through retries and unchanged step identities.
  - **CREATE:** `protected publication and revert cases` in `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts`: add the cases below to the file created by prerequisite Task 2, reached through Task 3, and fix affected scanner/resume fixtures; the same NEW inventory row owns the file.
  - **DEPENDS ON:** 3.
  - **DONE WHEN:** All nine named tests pass; every protected-file writer receives pre-edit plan approval and all build/debug/ship publication/fallback routes require current actual-candidate scope evidence. Real local refs and PR transport stay unchanged for missing approval or material/unproved scope; in-scope bytes/base changes publish without another answer. Revert preserves unrelated bytes and rejects changed snapshots; Stop/resume, handover/flush, replay, ship close/fallback, once-only close effects and final-return data remain correct. Existing helper caller contracts survive. The exact workflow word total is unchanged and `node scripts/gate/bkit-text-ceiling.mjs check` passes after instruction synchronization.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` `reverts only reviewed changes and preserves unrelated work` fails on unrelated staged, unstaged or committed content being lost or reviewed paths not matching base bytes afterward.
    - `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` `refuses revert after the reviewed snapshot changes` fails on a newer protected edit being overwritten using an older answer.
    - `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` `persists approve stop and resume without publishing unresolved work` fails on restart losing the answer or an unresolved review reaching publication, including close followed by protected publication pause repeating close effects, losing final-return data or replacing the original review. In the same fixture, configure a regression test as protected and exercise Debug Step 5 with its path known at dispatch and discovered midway. Assert existing bytes remain identical (a new file stays absent) while pending. Resume the same reproduction operation with verified approval, write the test and retry in scope with no second question. Change the planned test target or effect on retry and assert a new pending proposal before any further protected bytes change.
    - `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` `keeps a local remote unchanged until planned protected-file scope is approved` fails on a bare-remote ref advancing without verified approval or with material/ambiguous/unmapped scope, or on demanding another answer after in-scope implementation and changed-base retry; cover CI and custom protected paths and assert actual outgoing diffs and remote refs.
    - `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` `blocks PR transport and MCP publication payloads until approval` fails on create/merge or actionable mutating fallback while planned approval or candidate scope is unresolved, or on repeating approval solely for in-scope bytes/base changes.
    - `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` `keeps handover abort push and shared flush resumably paused until approval` fails on the no-open-PR abort push or shared-checkout flush advancing a real bare-remote ref for protected changes, including configured bookkeeping paths, or converting pending review to push failure.
    - `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` `checks replay ship close and fallback candidates before every write` fails on replay/foreign commits, moved-base retry, ship close or refused-push fallback publishing material/unproved protected-file scope, reusing stale scope evidence or requesting another answer for proved in-scope changes; assert prepared patches, real local remote refs and offline create/merge order.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `routes build and debug publication through protected review` fails on a source/transformed route editing CI or a custom protected path before planned approval, including held/local/delegated/later-fix work or Debug Step 5 reproduction, omitting the discovery-before-first-write instruction from the reproduction dispatch, bypassing candidate scope checks, repeating in-scope approval, losing resume/revert or treating pending review as failure.
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `checks protected review before ship publication and changed-candidate retries` fails on protected-file delegation/conflict editing before planned approval, publication/landing bypassing scope checks, changed-base retries repeating in-scope approval or ship step identities changing.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Document the confirmed contract and regenerate shipped artifacts.
  - **READ:** `.agents/docs.md`: retain existing topic homes; no new document is needed.
  - **READ:** `docs/architecture.md`: keep generated output and canonical source boundaries intact.
  - **READ:** `docs/technology.md`: rebuild committed output and render installed mirrors.
  - **READ:** `docs/security.md`: document specific owner authority and untrusted review evidence.
  - **READ:** `docs/testing.md`: document the new real Git lifecycle coverage.
  - **READ:** `docs/data-schema.md`: document additive review metadata.
  - **READ:** `docs/observability.md`: document structured routes and failures.
  - **READ:** `docs/deployments.md`: retain existing publishing and CI behavior.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: document pre-edit approval, original-human provenance, scope continuity/materiality, separate candidate/revert identities, saved operations and the settled up-front timing for CI and custom protected paths.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate registered new flags and structured outputs with `pnpm cli:sync`.
  - **UPDATE:** `docs/data-schema.md`: document immutable plan approval/provenance, per-candidate scope mappings, separate revert snapshots and saved operations in existing record sections.
  - **UPDATE:** `docs/security.md`: describe approval of specific planned protected-file work before editing, retained in-scope authority, pending ambiguity, both-tree policy union and safe input/revert handling.
  - **UPDATE:** `docs/observability.md`: distinguish approved plan, refreshed candidate, material/unproved scope, missing provenance, stale revert and stop diagnostics.
  - **UPDATE:** `docs/testing.md`: register pre-edit ordering, scope continuity/drift and lifecycle ground-truth assertions without claiming automated arbitrary-YAML equivalence.
  - **DEPENDS ON:** 4.
  - **DONE WHEN:** All Documentation Updates rows are reflected in their canonical homes; instruction dry-run/sync leaves no unexpected drift; `pnpm build`, CLI synchronization, `bkit upgrade`, render baseline regeneration where required, `bkit:check:dist`, `bkit check` and the declared static/unit/integration gate pass; a fresh scratch consumer's installed CLI emits the expected pause/no-match routes and its generated host payloads retain protected review. Generated output is included in the implementation change, with no direct CI-file edit.
  - **TEST FIRST:** n/a — documentation, catalogs and regenerated build/mirror baselines; behavior tests land with Tasks 1–4 and are not replaced by baseline regeneration.

<!-- bkit:task 5 end -->
<!-- bkit:group 1 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] Every NEW file has its Reuse Inventory reason and every EXTEND modifies its named owner.
- [ ] All 25 planned tests were recorded red before their corresponding logic, or identified as updated existing tests by the build protocol; existing scanner and ordinary-pause regression checks also pass.
- [ ] Planned tests preserve review coverage and the superseding owner timing/scope policy; no test-first exception exists without owner authorization.
- [ ] The settled approval timing and scope continuity for CI and custom protected paths, separate snapshot-bound revert and existing gates are preserved.
- [ ] Every task's DONE WHEN is satisfied; broken existing tests caused by these changes are fixed in that task.
- [ ] **Gate 2 — Verified:** every box above is checked. These review boxes are advisory; runbook DONE WHEN fields carry required checks.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] Every Derived Test Matrix row maps to its task's named passing test.
- [ ] Documentation Updates rows match the implementation and `.agents/docs.md` remains accurate.
- [ ] Explicit diagnostics distinguish scan failure, absent attribution/provenance, unanswered plan approval, material/unproved scope, candidate refresh and refused snapshot revert.
- [ ] **Gate 3 — Verified:** every box above is checked. Required documentation and generated artifacts are included in Task 5's DONE WHEN.

## Verification Plan

### Automated Tests

- [ ] Run the settings, scanner/decision, lifecycle and workflow-audit files from the matrix through the repository's declared file-runner contract. Use real temporary Git and status files; destroy only each test's own temporary fixtures.
- [ ] Run the deepest applicable declared gate, `bkit:gate:static-unit-integration`, with its existing test-lock contract. Do not introduce a CI lane or edit GitHub workflow files for this feature.
- [ ] Run the instruction tool's dry report, synchronize only expected clause changes, regenerate CLI docs and host mirrors, then confirm `bkit check` and `bkit:check:dist` pass. Fix affected render snapshots as generated baselines, never as test-first proof.
- [ ] Confirm `tsconfig.json` keeps test sources out of production output through the existing build configuration; no test-only runtime dependency is introduced.
- [ ] Dogfood the built CLI in a fresh scratch consumer: unapproved planned protected-file editing stays pending even held/local; a verified human plan answer authorizes the writer, in-scope implementation/verification/base retries reach publication without another answer, and material/unproved scope stays pending. Revert requires a separate current-snapshot answer and preserves unrelated work. Inspect dispatch evidence, generated files and Git refs; custom protected paths follow the same one-time up-front approval.

No browser, application database, migration, network service or live host run is required. Tests of PR transport ordering use offline fixtures; no claim of external GitHub behavior is made by those fixtures. All items are build-phase verification, not checks executed during this planning run.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** the Automated Tests checks have actual output or on-disk evidence. Required checks remain in the runbook's DONE WHEN fields; this advisory box adds no independent merge condition.

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing and is not a Gate 1 human confirmation.

- [ ] Review a synthetic planned protected-file change before any edit. Confirm paths, intended effects, limits, reason and recommendation are concrete and a held/local or delegated writer cannot start without its original-human approval.
- [ ] In a managed run, confirm the manager verifies and relays that original human answer; neither its recommendation nor a blanket run grant supplies authority.
- [ ] Interrupt and resume a pending pre-edit/publication question and an approved in-scope operation. Confirm the saved question/approval survives without duplicate close effects or repeated in-scope approval.
- [ ] Revise implementation bytes and move the base within approved intent; confirm no new approval is requested. Introduce materially different or unproved scope and confirm it stays pending. Separately authorize current-snapshot revert, then alter that snapshot and confirm it refuses overwrite; unrelated work survives and validation reruns.
