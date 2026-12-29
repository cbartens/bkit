# Ask the Owner When a Change Touches CI Files or Other Set Paths Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals
Replace an instruction-only approval rule with an engine-selected review route for protected file changes at publication boundaries. Reuse the branch diff scanner and durable Decision Pause records so ordinary runs continue automatically and protected changes wait for a concrete decision that survives resume. The owner's existing decision requires the specific CI diff to be approved by the owner, including managed runs.

**Workstream dependencies:** None. This plan covers issue #1155 without a parent design or separate workstreams.
**Related Issues:**

- #1155 — Ask the owner when a change touches CI files or other set paths (open) — https://github.com/cbartens/bkit/issues/1155
- #1012 — Project goals audit (open) — https://github.com/cbartens/bkit/issues/1012
- #1151 — Rules: say what to do in a workflow when a rule asks a person (closed) — https://github.com/cbartens/bkit/issues/1151
- #1082 — Area: Workflow reviews, gates and checks (open) — https://github.com/cbartens/bkit/issues/1082
- #1143 — Guard: refuse once instead of asking; manager reviews retries (closed) — https://github.com/cbartens/bkit/issues/1143

## 👤 ⚠️ Acceptance Scenario
### Narrative
One mechanic, used for every path that needs a person: **if the diff touches a listed path, the workflow asks a question.** It doesn't fail or abort the run.
### Success Criteria
- A build whose diff touches `.github/workflows/` stops at the Decision Pause before the PR, with the files and diffs listed. It is not sent to the Failure Path.
- A diff that touches no listed path runs as today, with no extra step.
- A project can add patterns in settings without editing a workflow.
- The question names the changed files and gives revert as one of its answers.
- The same scan runs wherever a workflow publishes a diff: build, debug and ship.
### Process Sketch
- **WHEN** a build reaches publication with a changed CI file **→ THEN** the engine supplies its path, full diff and task or finding attribution to a Decision Pause.
- **WHEN** the run is managed **→ THEN** the manager presents the CI diff, reason and recommendation to the owner and waits for that specific approval.
- **WHEN** the owner approves the reviewed change **→ THEN** the workflow resumes at the publication check and continues only while the reviewed protected diff remains current.
- **WHEN** the owner selects revert **→ THEN** the reviewed files return to their publication-base state, unrelated work remains, and validation runs again.
- **WHEN** the owner selects stop or has not answered **→ THEN** publication remains suspended with a resumable decision record.
- **WHEN** no listed path changes **→ THEN** the workflow follows its current route without a question.
- **WHEN** settings or a diff cannot be read safely **→ THEN** publication remains blocked with a diagnostic rather than treating the scan as clean.
### Concrete Example
**Setup:** An owner is supervising a managed build. A task changes a file under `.github/workflows/`, and the branch is ready for its publication step.

**Steps:**

1. The build reaches publication → the engine identifies the changed CI file and produces its full diff and task or finding attribution.
2. The manager receives the review → the manager presents the diff, reason and recommendation to the owner, with approve, revert and stop choices.
3. The owner approves that diff → the workflow records the answer, rechecks the protected diff and resumes publication while that approval is current.

**Outcome:** The actual CI change is reviewed by the owner before publication, and the workflow retains a durable record of the decision.
### Edge Cases
<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| No listed path changes. | No question or decision artifact is created; the existing route continues. |
| A project adds another protected pattern. | The shared setting applies to build, debug and ship without editing workflow files. |
| CI review occurs in a managed run. | The manager forwards the diff, reason and recommendation to the owner; a standing run grant or manager recommendation does not approve it. |
| An answer is missing, headless or assumed. | Publication remains paused; no default acceptance or Failure Path replaces the required answer. |
| The protected diff changes after approval or resume. | The prior approval cannot authorize the changed diff; another concrete review is required. |
| A protected file is added, deleted, renamed or has a binary diff. | The review includes the full change representation; both sides of a rename are checked and a binary change is identified with its object identities. |
| The owner selects revert. | Only the reviewed protected changes are restored to the publication base after checking the snapshot; unrelated files are preserved and affected gates rerun. |
| The owner selects stop, or the session is interrupted. | The decision remains durable and the run resumes at the protected-diff check without publication or failure routing. |
| A pattern is malformed, the base is unavailable or Git fails. | The command reports the exact problem, produces no clean or approval result and blocks publication. |
| A changed path has spaces or unusual characters. | Git paths are read as NUL-delimited values and passed as literal argv entries. |
| No task or finding can be proved to own a changed file. | The review says attribution is unavailable and shows the relevant commits; it does not invent an origin. |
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
| Approval binds the base and protected content, and expires when either changes. | Integration | `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` | 2 |
| Existing scan-diff modes retain their exit codes and output. | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 2 |
| Only an explicit owner answer approves a CI review. | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| Headless, assumed and standing-grant answers cannot approve a protected review. | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| Revert and stop remain distinct engine routes. | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| An interrupted protected review remains open and resumable outside the build loop. | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 3 |
| Ordinary decision pauses retain their existing behavior. | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 3 |
| Revert restores only reviewed files and preserves unrelated work. | Integration | `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` | 4 |
| A changed review snapshot refuses revert until reviewed again. | Integration | `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` | 4 |
| Approval, stop and resume leave durable records and prevent publication while unresolved. | Integration | `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` | 4 |
| A real local bare remote receives no protected commit until the exact diff is approved. | Integration | `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` | 4 |
| PR creation and merge transport are not invoked before the local approval check passes, including MCP fallback. | Integration | `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` | 4 |
| Build publication and debug push or local landing route through the engine check. | Integration | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| Ship checks both publication and final landing, including retry and conflict-resolution routes. | Integration | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 4 |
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
| Decision kind | `PROTECTED_DIFF` with approve, revert and stop | New review cannot be assumed; ordinary pause behavior remains unchanged. |
| Review identity | Resolved base plus exact protected change digest | A changed protected diff or base invalidates prior approval. Unrelated commits do not require another answer if the reviewed identity remains identical. |
| CI candidate preparation | Owner-confirmed answer to Q3 | Changes the current pre-edit instruction only if the owner confirms preparing a candidate for review. Publication always requires the owner's approval of the actual CI diff. |
| New integration suite | `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` | Colocated cross-command boundary tests; no public API or module rename. |

No database, published symbol signature or workflow step key is removed or renamed. Existing automated runs with protected changes now wait at a durable review rather than publishing; this is the intentional behavior change.
### 👤 ✅ Human Confirmation
- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

## 👤 ⚠️ Open Questions & Assumptions
> [!CAUTION]
> 🛑 The owner reads and confirms this section. Unanswered choices stop Gate 1.

- **Q1 — Where should projects list their extra protected files?** The owner chooses a shared publication policy or a separate setting for each workflow.
  - A) One shared list — every publishing workflow uses the same policy and projects configure it once.
  - B) A separate list for each workflow — projects can vary the policy, but lists can drift.
  - Recommended: A) One shared list — all three workflows must enforce the same protection. Proposed name: `bkit.workflows.approvalPaths`, read by `readBkitConfig` in `.bkit/core/engine/shared/settings.ts`.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Q2 — How should patterns be written?** The owner chooses the scanner's existing regular-expression convention or shell-style wildcards.
  - A) Regular expressions on repository-relative paths — reuse the existing scanner directly and document literal directory matching.
  - B) Git path patterns — match other project settings, but add a second pattern interpretation to the scanner.
  - Recommended: A) Regular expressions — the current scanner already accepts them. The proposed mandatory CI pattern is `^\.github/workflows/`; additional entries are validated strings, deduplicated and matched against exact repository-relative Git paths. The mandatory CI entry cannot be removed with an empty list.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Q3 — May a run prepare a reviewable CI change before asking?** The owner must confirm how the existing pre-edit rule should work with review of an actual proposed diff.
  - A) Prepare the candidate in the isolated branch, then ask before publication — the owner sees the actual change and can approve, revert or stop.
  - B) Ask before preparation and again on the actual diff — preserves the present pre-edit stop and adds another interruption.
  - Recommended: A) Prepare the candidate, then ask — this implements the requested diff review and replaces the unstructured wait. Update the `CI edits` rule only after this plan is confirmed. A standing run grant remains insufficient for either route's actual CI approval.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Assumption:** This protection is a publication condition, independent of optional loop `ask` settings → treating it as an ordinary recommendation would let headless or unattended runs publish unapproved CI changes.
- **Assumption:** CI protection is a mandatory floor and configured patterns add to it → allowing configuration to remove it would invalidate the owner's specific-diff approval policy.
- **Assumption:** A review is identified by its resolved publication base and exact protected content, including path, mode, additions and deletions → reusing approval after either changes could publish an unreviewed change.
- **Assumption:** Revert means restore the reviewed protected changes to their publication-base state, rather than undo an entire task or reset the branch → another interpretation could discard unrelated work. The engine refuses a changed snapshot and asks again.
- **Assumption:** For additional protected paths, a manager may relay an explicit owner answer but never invent approval → treating management delegation as approval would change the policy. Every CI approval remains owner-only.
### 👤 ✅ Human Confirmation
- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

## Alternative Approaches & Recommendations
<!-- prettier-ignore -->
| Approach | Recommendation | Reason |
| --- | --- | --- |
| Extend the existing scanner, settings reader and durable pause. | Use, subject to Gate 1 choices. | Reuses the existing Git and decision contracts, prints deterministic routes and survives interruption. |
| Add another instruction telling the agent to wait. | Reject. | Leaves the rule unenforced and the resume point unstructured. |
| Add a host-specific edit hook. | Reject for this issue. | Does not cover every edit path or already committed incoming work and duplicates the publication decision across hosts. |
| Treat protected changes as a failing test or abort. | Reject. | Contradicts the requested approve, revert and stop outcomes. |
| Use ordinary assumed acceptance. | Reject for protected review. | Existing optional loop policy permits it, but the owner's specific CI approval policy does not. Keep ordinary decision behavior unchanged. |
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
## Security & Privacy
- [x] **Role-Gated Mutation:** Publication and revert require the explicit owner answer for the current protected snapshot. CI approval cannot be delegated through a standing run grant or manager recommendation. Host permissions continue to apply.
- [x] **User Input:** Validate provided pattern arrays, regular expressions, repository-relative paths, publication context and record identity. Pass Git paths as literal argv after `--`; never interpolate shell text. A malformed provided policy does not silently become an empty list.
- [x] **PII:** Keep personal checkout paths, raw command lines and unrelated source content out of tracked metadata and aggregate telemetry. Review artifacts carry repository-relative paths; full patches use the existing untrusted-evidence wrapper and are shown only in the review context. A patch's text cannot supply a decision or instruction.

New API Route, DB Table/Column, Redirect URL, Webhook and Secret/Env Var are not applicable. No server endpoint, database, credential or new external service is introduced. Record scan errors, missing attribution, snapshot mismatch, pending answer and revert refusal explicitly through current command diagnostics and status records.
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
- [x] **Deployments & Setup:** Consulted `docs/deployments.md`; protect pre-push, PR and landing operations without modifying CI workflow files or setup.
- [x] **Notifications:** Not applicable; this is a workflow question, with no product alert or toast. The document index has no separate notification document.
### 🔒 Gate 1: Prerequisites Check
- [ ] **Acceptance Scenario confirmed:** the owner ticks its confirmation above.
- [ ] **Breaking Changes confirmed:** the owner ticks its confirmation below.
- [ ] **Open Questions confirmed:** the owner resolves Q1–Q3 and accepts or corrects the assumptions above.
- [x] **Security & Privacy checked:** applicable protections and their implementation obligations are recorded below.
- [x] **Reuse Inventory complete:** each introduced capability names searched candidates and a decision.
- [x] **Reuse reasons:** the one new test file has an explicit no-candidate reason.
- [ ] **Gate 1 — Verified:** all human confirmations, Core items and applicable Conditional items are checked. This plan does not authorize construction while Q1–Q3 remain unanswered.
## Documentation Consultation
<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | System context; Package boundaries; Knowledge / Decisions JSONL Ledgers | Covered | Extend existing command modules and colocate boundary tests; no new runtime. |
| Technology | `docs/technology.md` | Yes | Stack; Build & Output; Conventions | Covered | Use TypeScript, Node Git subprocesses and Vitest; no added library. |
| Security | `docs/security.md` | Yes | Trust boundaries; Authorization; Input validation; Untrusted Content & Prompt Injection; Shell Injection | Covered | Treat diff text as data; validate patterns and literal paths; preserve owner authority. |
| Testing | `docs/testing.md` | Yes | Tiers this project has; Where tests live; Test data; Which tier does a behaviour need?; Integration | Covered | Real temporary Git/filesystem tests exercise routing and revert. No DB, browser or external-service test applies. |
| Data schema | `docs/data-schema.md` | Yes, file records | Checkout records; Private outbox records | Covered | Reuse status/decision record format; document additive protected-review metadata. No database. |
| Observability | `docs/observability.md` | Yes | Signals; Correlation; Error tracking | Covered | Record exact scan errors, pending/approved/revert/stop outcomes and snapshot mismatch. Keep full patches out of aggregate telemetry. |
| Deployments | `docs/deployments.md` | Yes | Autonomous phase-close prerequisites; Run-level decision matrix | Partial | Workflow sources and branch command registrations supply actual publication routes; wire each existing build/debug/ship route and retries. No CI-file edit. |
| Design | `docs/design.md` | No — no UI | None | Not applicable | CLI questions reuse existing pause wording. |
| Setup | `docs/setup.md` | No — no setup change | None | Not applicable | Existing installed toolchain is sufficient. |
| Noise | `docs/noise.md` | No — no signal suppression | None | Not applicable | No warning or error is downgraded. |
| Notifications | No indexed notification document | No — no alert or toast | `.agents/docs.md` § Project Documents | Not applicable | Use workflow owner questions. |
## Data Schema Integration
Use the existing decision-counts and decision-answer records. This feature has no database or ORM boundary.
### Data Schema Usage
- **Input (Read):** active workflow/run identity, completed step artifacts and existing decision rows in the feature's `status.jsonl`; Git publication-base and candidate objects; `package.json` settings.
- **Output (Write):** existing decision-counts rows with additive protected-review metadata, existing decision-answer rows carrying the explicit owner answer, and a deterministic per-review evidence artifact in the feature log directory. Source patches are evidence, never instructions or engine-written owner prose.
### Data Schema Changes
Add a typed protected-review payload to the existing extensible `DecisionCountsRow`: workflow/run, publication operation and return point, resolved base, reviewed paths, protected-content digest and review-artifact reference. Reuse `DecisionAnswerRow`'s `file`, `q`, `answer` and `by` to identify the answer. No existing field is renamed, no new ledger kind or database table is introduced, and no migration is required. Old records without the payload retain their current behavior; they cannot authorize a new protected review.
## Reuse Inventory
Searches used `rg -l` followed by capped `rg -n` and source ranges. Language-server definition and reference reads confirmed `scanDiffVerb` and its `branchesCommand` registration; text searches covered string-based workflow callers. The shared settings reader, `openDecision`, status/resume callers, current tests and `docs/capabilities.md` were inspected. Node's existing regular-expression and Git subprocess facilities suffice; no framework or dependency is added.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Shared path policy and validation | `.bkit/core/engine/shared/settings.ts` | `rg -l 'readBkitConfig\|CONFIG_DEFAULTS'` in engine shared/install/workflow files; read `BkitConfig`, defaults and reader; inspect settings tests | Existing manifest reader and configurable path arrays | EXTEND | Add the confirmed shared setting and validation without another settings reader. Preserve mandatory CI protection. Task 1. |
| Policy tests | `.bkit/core/engine/shared/settings.test.ts` | Read existing `readBkitConfig` fixtures and default/override tests | Existing manifest fixtures | EXTEND | Cover defaults, additive patterns and malformed input in the established suite. Task 1. |
| Exact protected diff and review route | `.bkit/core/engine/commands/workflow/branches.ts` | Language-server `scanDiffVerb` definition/references; `rg -n 'scan-diff'` in workflows; read registration and Git handling | Existing scanner and branch publication commands | EXTEND | Extract and reuse the scanner's Git collection for an approval mode, retaining existing selectors and exit semantics. Tasks 2 and 4. |
| Scanner compatibility tests | `.bkit/core/engine/commands/workflow/branches.test.ts` | Inspect current scanner suite and real-Git helpers | Existing scan-diff tests | EXTEND | Keep current callers' output and polarity intact. Task 2. |
| Durable owner answer and explicit routes | `.bkit/core/engine/commands/workflow/decisions.ts` | `rg -l 'Decision Pause\|decision'` in workflow commands; inspect counts/apply imports and current record contracts | Existing counts/check/apply/answers verbs | EXTEND | Add protected-review rules rather than a parallel approval store. Task 3. |
| Protected pause parsing and resume | `.bkit/core/engine/commands/workflow/open-decision.ts` | Read `OpenDecision`, `BARE_COUNT_QUESTIONS`, `unwrittenPause`, `openDecision`; inspect status/workflow resume callers | Existing workflow-specific decision filenames and folded status rows | EXTEND | Carry protected metadata and retain unresolved reviews across build, debug and ship. Task 3. |
| Decision record typing | `.bkit/core/engine/ledgers/status.ts` | Read `DecisionCountsRow` and `DecisionAnswerRow`, including extensible payloads | Existing status row types | EXTEND | Type the additive review payload in its existing owner. Task 3. |
| Decision and pause tests | `.bkit/core/engine/commands/workflow/decisions.test.ts`, `.bkit/core/engine/commands/workflow/open-decision.test.ts` | Read both suites' fixtures and existing owner/headless answer cases | Current decision fixtures | EXTEND | Test owner-only approval and unchanged ordinary pauses. Task 3. |
| PR publication backstop | `.bkit/core/engine/commands/workflow/prs.ts` | Read command imports, open/merge registrations and test transport harness | Existing PR command layer | EXTEND | Recheck the current protected snapshot immediately before a mutating transport or MCP fallback instruction. Task 4. |
| Workflow wiring | `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/workflows/bkit-ship.md` | `rg -n 'Decision Pause\|branches push\|prs open\|scan-diff'`; read pause and push/resume routes | Existing publication blocks, build pause and debug/ship owner stops | EXTEND | Route through the common engine result and retain existing step identities. Task 4. |
| Workflow contract tests | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | Inspect workflow readers, provider transforms and ship step invariants | Existing shipped-text audit suites | EXTEND | Check the actual publication blocks and transformed hosts rather than pinning explanatory wording. Task 4. |
| Real Git and persisted-review boundary tests | `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` | `rg --files` in workflow commands; inspect branches, decisions, status and PR test harnesses; independent `rg -l` search for `scan-diff` and `Decision Pause` | Existing unit suites cover individual scanner/decision operations; none exercises a complete protected-review publication/revert lifecycle | NEW | Reason (a): no integration test owns this multi-command lifecycle. Keep the new test colocated with workflow commands per architecture. Tasks 2 and 4. |
| Owner rule, catalogs and project docs | `.bkit/instructions.md`, `.bkit/core/.agents/rules.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `docs/data-schema.md`, `docs/security.md`, `docs/observability.md`, `docs/testing.md` | Inspect CI-edits clause, source rule, catalogs, index and consulted topic sections | Existing canonical clause and documentation homes | EXTEND | Amend the existing homes and render installed copies. No parallel policy document. Task 5. |
## Architecture & Component Changes
Extend the CLI and shipped workflow payload. No new production module, runtime or library is required. All command flags below are proposed additions implemented by this plan, not commands available in the current CLI.

**Ledger rows:** `1155-protected-diff-review-engine-routes`, `1155-ci-diff-needs-specific-owner-approval`
### Database Migrations
None.
### Components
#### [MODIFY] `.bkit/core/engine/shared/settings.ts`

- **Existence Check:** The existing shared reader and defaults were opened.
- Add the Q1/Q2-confirmed shared policy, proposed as `bkit.workflows.approvalPaths`, with the mandatory CI floor. A project adds patterns once; a missing setting takes the floor. Reject malformed provided entries at the review boundary, including an unreadable manifest, rather than silently dropping policy. Preserve the current reader's behavior for unrelated callers.

#### [MODIFY] `.bkit/core/engine/commands/workflow/branches.ts`

- **Existence Check:** `scanDiffVerb`, its registration and existing branch helpers were opened.
- Add an approval selector, proposed as `scan-diff --approval`, mutually exclusive with existing selectors. Reuse its Git subprocess layer and NUL-delimited parsing. Existing `--paths`, `--marker`, `--code`, `--disabled-tests` and their exit polarity remain unchanged.
- The approval mode receives explicit active workflow/status and publication-base context. Compare the actual candidate and resolved publication-base trees, not merely the newest task or fix round. On in-place debug use the recorded starting snapshot for the outgoing run changes; on feature publication use the actual target; on ship re-evaluate after integration, conflict resolution or head movement.
- Include additions, deletions, renames, modes and binary identities. Scan both rename paths by using the existing no-renames representation. Use exact Git-relative names and literal argv. A protected uncommitted change or unreadable base prevents issuing a publishable snapshot.
- Emit `route` and review evidence. A clean match returns `continue` without an artifact or question. A hit returns `pause` with every protected path, full patch, resolved base, digest, return operation and proved task/finding references. If attribution cannot be proved, say so and include commit references. Reuse the existing pause numbering and files.
- Add the narrow revert action to the same owner: require an explicit recorded Revert for the matching snapshot, reject changed files, restore only reviewed changes from the publication base and keep unrelated staged, unstaged and committed changes. Never reset the branch or remove an entire task's work.
- Revalidate approved protected content immediately before branch publication and after any retry that changes its base or candidate. A missing, stale, assumed or non-owner approval emits the pause route before Git push runs. Read-only scanning errors remain errors with no clean result.

#### [MODIFY] `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/engine/commands/workflow/open-decision.ts`, `.bkit/core/engine/ledgers/status.ts`

- **Existence Check:** Current decision counts, answer types, pause parsing and resume readers were opened.
- Add the protected-review kind and typed metadata to the current counts/answer system. The orchestrator writes the question; the engine writes deterministic evidence and answer records. Show approve, revert and stop with their exact effects. Approval is not an ordinary Accept that may be assumed.
- Only `decisions apply --by=owner` with the explicit answer to that review can approve. Managed runs route the concrete review to the manager, who presents CI diff, reason and recommendation to the owner and relays the answer. Manager recommendation, `ask: false`, headless mode, a standing grant, skip, deferred acceptance and prior loop allowances cannot approve it.
- Return engine routes `continue`, `pause`, `revert` and `stop`; re-evaluate the snapshot before allowing continue. Missing answers and headless reviews remain open and resumable, with no failure verdict. Stop remains a deliberate suspension. Revert returns to the affected verification path before publication.
- `openDecision` already accepts a workflow name. Extend that reader and its bare-question validation for the protected kind rather than adding a separate store or changing ship step keys. `workflows start` and `status resume` must return the same persisted pending review through their current callers. Existing ordinary pause rules remain intact.

#### [MODIFY] `.bkit/core/engine/commands/workflow/prs.ts`

- **Existence Check:** PR open/merge registrations, transport imports and tests were opened.
- Apply the same current-snapshot approval precondition before PR create/merge transport and before emitting a mutating MCP fallback action. Carry the candidate/base context through existing command inputs. Read-only probes remain unchanged. This is a local policy decision; no provider API is added.

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/workflows/bkit-ship.md`

- **Existence Check:** Publication callers and the build pause were opened.
- Build checks before its first outgoing protected diff and before PR or local landing. A held local build defers the check until a publication is actually requested.
- Debug checks before remediation/summary/close pushes, PR creation and in-place shared-branch publication. The scan covers all outgoing changes, including committed changes inherited when the run starts, as determined by that operation's actual base.
- Ship checks before feature pushes or an initially absent PR is created, and again on the final candidate before landing. Recheck after conflict resolution, regeneration or a changed base. Already-landed entry routes do not invent a review for nonexistent outgoing changes.
- Reuse the Decision Pause's question, answer and durable resume mechanics with workflow-neutral protected routing. Never send a matched path, unanswered review, chosen revert or chosen stop to the Failure Path. A manager receives the review; CI approval still comes from the owner.
- Preserve existing step keys and normal gate policy. Resume handles an open protected review before proceeding from a prior DONE publication step. After revert, rerun the affected declared checks, then scan again. Each publication block and MCP fallback follows the engine's route rather than reinterpreting whether a path is important.

#### [MODIFY] Existing test suites named in Derived Test Matrix

Extend the named suites alongside their logic. No later task owns the tests for an earlier behavior change.

#### [NEW] `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts`

- **Reuse Check:** Reuse Inventory's real-boundary row, reason (a): no existing integration suite owns the cross-command review lifecycle.
- Use real temporary Git repositories, real status/decision artifacts and a local bare remote. Assert exact protected patch data, durable answers, file bytes, unrelated work and remote ref identities. Use the existing offline external-command fixture style only to prove whether PR transport was called; the local approval boundary itself is not mocked.

#### [MODIFY] Existing canonical rule, catalogs and project documentation named in Reuse Inventory

Align the CI-edits clause with the owner-confirmed candidate preparation policy and specific-diff approval. Describe the shared setting, command input/output and resume/revert routes in their existing homes. Regenerate installed mirrors and built `dist/` from canonical sources in the build phase.
### Cron Jobs & Scheduled Tasks
None.
## Supersession Inventory
None. Existing scanner, settings and pause owners are extended in place; no production artifact is replaced. Remove the unstructured CI wait from the existing rule/workflow wording when the confirmed structured route replaces it, without keeping a duplicate wait or deprecated policy path.
## Documentation Updates
<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/instructions.md` and `.bkit/core/.agents/rules.md` | Update the existing CI-edits clause after Q3 is confirmed; preserve owner-only approval of the actual diff and render its carriers. Task 4 owns policy wording. |
| `.bkit/core/.bkit/workflows.md` | Document shared path policy, mandatory approval exception to ordinary headless defaults, pause records, managed review and publication/resume/revert routes. Keep all three workflow catalog rows current. |
| `.bkit/core/.bkit/cli.md` | Regenerate the scanner/decision/publication command contracts from registered flags and output fields. |
| `docs/data-schema.md` | Record additive protected-review metadata on existing status records and the review evidence artifact. |
| `docs/security.md` | Record owner-only CI approval, mandatory CI floor, untrusted diff handling and publication checks. |
| `docs/observability.md` | Record review routes, snapshot mismatch and scan/revert diagnostics with their current producers. |
| `docs/testing.md` | Add the real Git/review lifecycle suite and its remote-ref and file-byte ground-truth checks. |

No architecture placement, technology, cron, notification or document-index change is required. Reuse existing documented homes and generation paths.
## Rollback Strategy
Code-only — `git revert` of the implementation commits is sufficient. Rebuild the CLI and regenerate mirrors from the reverted canonical sources. Preserve existing review/status artifacts as evidence; additive review records need no migration. Reverting this feature restores the instruction-only approval enforcement, so the owner must resume manual specific-diff review until a corrected implementation lands. An empty approval list is not a rollback mechanism because CI protection remains mandatory.
## Agent Execution Runbook
One group contains five tasks and 22 planned tests, within the caps of five tasks/25 tests per group and ten tests/three test files per task. Build in the order below. One PR for all work is fine; any intermediate commit or PR sequencing is advice, not a gate.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Shared protected-diff review through publication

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

- [ ] **TASK 2:** Extend the scanner with exact protected-review evidence.
  - **READ:** `docs/architecture.md`: keep Git and scanner ownership in the existing command layer.
  - **READ:** `docs/technology.md`: use current subprocess facilities and no new dependency.
  - **READ:** `docs/security.md`: pass literal paths and treat patch content as untrusted evidence.
  - **READ:** `docs/testing.md`: exercise real temporary Git/filesystem boundaries.
  - **READ:** `docs/data-schema.md`: use the existing feature log and extensible decision records.
  - **READ:** `docs/observability.md`: return structured routes and explicit scan diagnostics.
  - **READ:** `docs/deployments.md`: compare the actual outgoing candidate and target context.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.ts`: extend `scanDiffVerb` and `branchesCommand` to add and register approval-mode inputs, reuse Git collection, produce exact evidence and a base/content identity, and reject unreadable context. Preserve all current scanner selectors and exit semantics.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.test.ts`: retain and extend scanner compatibility checks.
  - **CREATE:** `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts`: real Git/status fixtures for the scanner lifecycle; Reuse Inventory reason (a), no existing integration owner for this multi-command boundary.
  - **DEPENDS ON:** 1.
  - **DONE WHEN:** All seven named tests pass; review evidence reflects real Git changes, no-match scanning creates no pause, errors never read as clean, and changed base or protected content changes the approval identity.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` `continues without a review when no protected path changes` fails on an unrelated change creating an owner question or review artifact.
    - `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` `captures protected additions edits deletions and both rename sides` fails on a real changed path or full patch being missing from review evidence.
    - `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` `preserves binary identities and unusual filenames` fails on binary changes lacking object identity or paths being split or reinterpreted.
    - `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` `reports proved attribution or explicitly unavailable attribution` fails on missing origins being invented or proved task/finding evidence being omitted.
    - `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` `blocks unresolved bases and Git scan failures` fails on a failed scan producing a continue route.
    - `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` `invalidates approval when the base or protected content changes` fails on a changed protected snapshot retaining the reviewed approval identity.
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `preserves existing scan-diff selectors and exit polarity` fails on current paths, marker, code or disabled-test callers changing output or exit meaning.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Make protected review an explicit owner decision that survives resume.
  - **READ:** `docs/architecture.md`: extend current decision owners and preserve caller boundaries.
  - **READ:** `docs/technology.md`: use existing TypeScript and persisted-file conventions.
  - **READ:** `docs/security.md`: enforce the actual owner's answer and keep diff text out of decision authority.
  - **READ:** `docs/testing.md`: cover decision logic and retain current ordinary-pause fixtures.
  - **READ:** `docs/data-schema.md`: add typed metadata to the existing status record, with no migration.
  - **READ:** `docs/observability.md`: preserve clear unanswered, approved, revert and stop outcomes.
  - **READ:** `.bkit/core/engine/commands/workflow/status.ts`: preserve its existing open-decision lookup and resume output.
  - **READ:** `.bkit/core/engine/commands/workflow/workflows.ts`: preserve `workflows start`'s active-run open-decision lookup.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: validate protected evidence, record explicit owner choices and emit deterministic protected routes; refuse headless, assumed or standing-grant approval and never defer this requirement past publication.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.ts`: recognize the protected kind for build/debug/ship, retain its publication return point and keep missing, malformed or interrupted protected evidence unresolved.
  - **UPDATE:** `DecisionCountsRow` in `.bkit/core/engine/ledgers/status.ts`: type the additive review payload without changing ordinary record meaning.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: cover owner authority and explicit routes, fixing affected existing cases.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.test.ts`: cover protected resume and unchanged ordinary pauses.
  - **DEPENDS ON:** 2.
  - **DONE WHEN:** All five named tests pass; only explicit owner approval of current evidence yields continue, and protected pending/stop routes remain resumable for all three workflows.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `requires an explicit owner answer for a CI review` fails on a manager recommendation or unrelated owner answer approving the CI change.
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `refuses headless assumed and standing-grant protected approval` fails on optional ask policy, a run grant or assumed acceptance satisfying protected review.
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `returns distinct revert and stop routes for protected review` fails on those answers being treated as acceptance or a failed workflow.
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `resumes interrupted protected reviews for build debug and ship` fails on an unanswered or incompletely written review being skipped or settled after restart.
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `preserves ordinary decision pause behavior` fails on the new protected kind changing existing optional recommendations or gate-rerun rules.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Enforce current review at every publication route and implement narrow revert.
  - **READ:** `docs/architecture.md`: keep publication policy in engine owners and workflow routing in payload sources.
  - **READ:** `docs/technology.md`: update canonical sources and verify every transformed host.
  - **READ:** `docs/security.md`: enforce owner authority before transport, including fallback instructions.
  - **READ:** `docs/testing.md`: test real Git and persisted decisions, with offline transport fixtures only for call ordering.
  - **READ:** `docs/data-schema.md`: persist the review identity and return point through current records.
  - **READ:** `docs/observability.md`: log scan errors, stale approvals and revert refusals explicitly.
  - **READ:** `docs/deployments.md`: retain existing CI and branch policies while gating actual publication.
  - **READ:** `.bkit/authoring.md`: follow clause ownership, contract tracing and generated-mirror rules.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.ts`: restore only the explicitly reviewed changes after a current-snapshot Revert answer; recheck approval before branch push and every changed-candidate retry, returning pause before any publication side effect.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/prs.ts`: check the same current approval before PR create/merge transport or a mutating MCP fallback payload.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: route first publication, PR/local landing, revert validation and resume through engine decisions.
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: cover remediation, summary and close pushes, shared-branch publication, PR creation and resume without treating a review as failure.
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: cover feature pushes, absent-PR creation, integration/conflict retries and final landing; preserve existing ship step keys.
  - **UPDATE:** `.bkit/instructions.md`: change the existing CI-edits clause to Q3's confirmed wording after running `pnpm instructions:show` for each changed workflow/rule basename; retain owner approval of each actual CI diff.
  - **UPDATE:** `.bkit/core/.agents/rules.md`: synchronize the confirmed clause into its canonical rule carrier with the instruction tools; do not edit CI workflow files.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: keep changed workflow catalog rows and protected-review routing contracts current in the same task.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: verify actual build/debug publication blocks and provider transforms.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: verify ship publication ordering, retry coverage and unchanged step identities.
  - **CREATE:** `protected publication and revert cases` in `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts`: extend Task 2's new lifecycle suite with the cases below; the same NEW inventory row owns the file.
  - **DEPENDS ON:** 3.
  - **DONE WHEN:** All seven named tests pass; pending/stale approvals prevent real local pushes and PR transport, Revert preserves unrelated bytes, Stop survives resume, and all build/debug/ship publication and fallback routes obey the engine result.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` `reverts only reviewed changes and preserves unrelated work` fails on unrelated staged, unstaged or committed content being lost or reviewed paths not matching base bytes afterward.
    - `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` `refuses revert after the reviewed snapshot changes` fails on a newer protected edit being overwritten using an older answer.
    - `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` `persists approve stop and resume without publishing unresolved work` fails on restart losing the answer or an unresolved review reaching publication.
    - `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` `keeps a local remote unchanged until the exact protected diff is approved` fails on the bare remote ref advancing before explicit current approval or after the protected diff changes again.
    - `.bkit/core/engine/commands/workflow/protected-diff.integration.test.ts` `blocks PR transport and MCP publication payloads until approval` fails on a create/merge call or actionable mutating fallback being produced while protected review is unresolved.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `routes build and debug publication through protected review` fails on a real publication block or transformed host bypassing review, losing resume/revert routing or treating a matched path as failure.
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `checks protected review before ship publication and changed-candidate retries` fails on absent-PR creation, feature pushes or final landing using stale review, or ship step identities changing.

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
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: finish the shared setting, manager/owner, record, headless, resume and revert reference sections without duplicating their rule homes.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate registered new flags and structured outputs with `pnpm cli:sync`.
  - **UPDATE:** `docs/data-schema.md`: record the new metadata and evidence artifact in the existing checkout-record section.
  - **UPDATE:** `docs/security.md`: describe mandatory CI protection, exact owner approval and path/patch input handling.
  - **UPDATE:** `docs/observability.md`: describe pending, approved, stale, revert and stop results and their diagnostics.
  - **UPDATE:** `docs/testing.md`: register the lifecycle suite and ground-truth assertions.
  - **DEPENDS ON:** 4.
  - **DONE WHEN:** All Documentation Updates rows are reflected in their canonical homes; instruction dry-run/sync leaves no unexpected drift; `pnpm build`, CLI synchronization, `bkit upgrade`, render baseline regeneration where required, `bkit:check:dist`, `bkit check` and the declared static/unit/integration gate pass; a fresh scratch consumer's installed CLI emits the expected pause/no-match routes and its generated host payloads retain protected review. Generated output is included in the implementation change, with no direct CI-file edit.
  - **TEST FIRST:** n/a — documentation, catalogs and regenerated build/mirror baselines; behavior tests land with Tasks 1–4 and are not replaced by baseline regeneration.

<!-- bkit:task 5 end -->
<!-- bkit:group 1 end -->
### 🔒 Gate 2: Code Implementation Check
- [ ] Every NEW file has its Reuse Inventory reason and every EXTEND modifies its named owner.
- [ ] All 22 planned tests were recorded red before their corresponding logic, or identified as updated existing tests by the build protocol.
- [ ] Planned test assertions remain intact; no test-first exception exists without owner authorization.
- [ ] The CI approval requirement and existing gates are preserved.
- [ ] Every task's DONE WHEN is satisfied; broken existing tests caused by these changes are fixed in that task.
- [ ] **Gate 2 — Verified:** every box above is checked. These review boxes are advisory; runbook DONE WHEN fields carry required checks.
### 🔒 Gate 3: Testing & Documentation Check
- [ ] Every Derived Test Matrix row maps to its task's named passing test.
- [ ] Documentation Updates rows match the implementation and `.agents/docs.md` remains accurate.
- [ ] Explicit diagnostics cover scan failure, absent attribution, unanswered review, stale approval and refused revert.
- [ ] **Gate 3 — Verified:** every box above is checked. Required documentation and generated artifacts are included in Task 5's DONE WHEN.
## Verification Plan
### Automated Tests
- [ ] Run the settings, scanner/decision, lifecycle and workflow-audit files from the matrix through the repository's declared file-runner contract. Use real temporary Git and status files; destroy only each test's own temporary fixtures.
- [ ] Run the deepest applicable declared gate, `bkit:gate:static-unit-integration`, with its existing test-lock contract. Do not introduce a CI lane or edit GitHub workflow files for this feature.
- [ ] Run the instruction tool's dry report, synchronize only expected clause changes, regenerate CLI docs and host mirrors, then confirm `bkit check` and `bkit:check:dist` pass. Fix affected render snapshots as generated baselines, never as test-first proof.
- [ ] Confirm `tsconfig.json` keeps test sources out of production output through the existing build configuration; no test-only runtime dependency is introduced.
- [ ] Dogfood the built CLI in a fresh scratch consumer: a committed protected change produces a pending review, an unrelated diff continues, an explicit answer resumes the same review and revert preserves unrelated work. Inspect actual generated files and Git refs.

No browser, application database, migration, network service or live host run is required. Tests of PR transport ordering use offline fixtures; no claim of external GitHub behavior is made by those fixtures. All items are build-phase verification, not checks executed during this planning run.
### 🔒 Gate 4: Automated Verification Check
- [ ] **Gate 4 — Verified:** the Automated Tests checks have actual output or on-disk evidence. Required checks remain in the runbook's DONE WHEN fields; this advisory box adds no independent merge condition.
### Manual Verification
> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing and is not a Gate 1 human confirmation.

- [ ] Review a synthetic protected diff in a scratch consumer. Confirm the displayed files, full diffs, attribution, reason and recommendation match the candidate, and the choices are approve, revert and stop.
- [ ] In a managed run, confirm the manager forwards the CI review to the owner and does not treat the run-start grant as its answer.
- [ ] Interrupt the pending review and resume. Confirm the same unresolved question returns and publication remains suspended.
- [ ] Approve, then change protected content. Confirm publication asks for the new actual diff. Revert a reviewed change and confirm unrelated work survives and validation runs again.
