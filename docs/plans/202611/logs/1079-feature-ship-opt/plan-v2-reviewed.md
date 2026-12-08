<!-- bkit:anchor
baseSha: 97a350fd6c2b006ba2491395459a1516cfa740dc
baseRef: origin/dev
bkitVersion: 6.2.0
bkitLatest: 6.2.0
-->
Verdict: PASS
<!-- verdict:end -->

# Tracker guide, areas and forms Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan for a portable local tracker guide, one area map and aligned filing forms.
> **Rules:** Follow the approved issue scope and the task order below.

## Context & Goals

Cover all five outcomes of the issue in one plan. The appendix's sample workstreams and task numbers describe the guide's examples. They add no feature scope or prerequisite.

The existing owners are the tracker reference, copy-and-own issue forms, project-document installer, template update reporter, audit prompt and tracker review prompt. Extend those owners and retain the owner's approval boundary. Installation establishes the canonical area path for every project. Tracker adoption is a separately approved operation.

**Workstream dependencies:** None. No parent design was supplied. Code delivery precedes publication. Feature acceptance follows publication and a released-version rerun.

**Related Issues:**

- [#1079 — Feature: Ship an opt-in tracker guide and align area docs and forms (open)](https://github.com/cbartens/bkit/issues/1079)
- [#1080 — How to organise work in the tracker (state unverified during planning)](https://github.com/cbartens/bkit/issues/1080)
- [#1084 — Area: Tracker and evidence connections (state unverified during planning)](https://github.com/cbartens/bkit/issues/1084)
- [#946 — GitHub blockers: write native Blocked-by links, not a body block (state unverified during planning)](https://github.com/cbartens/bkit/issues/946)
- [#1070 — Tracker children and field reads (state unverified during planning)](https://github.com/cbartens/bkit/issues/1070)

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> The owner confirms the feature's contract and the proposed names below.

### Narrative

Connecting a tracker gives bkit workflows a place to read and write issues. A new team still has to design its filing rules, hierarchy and forms. The shipped GitHub forms classify an idea and a well-defined change as `enhancement`. They also tie an idea to design although a feature may already be ready to plan. The audit filing instructions assign findings to the audit as children, which competes with the delivery hierarchy on trackers with one parent.

For the next update, ship one portable filing guide for GitHub, Linear and Jira. Every consumer migrates its responsibility map to `docs/areas.md`. Each team chooses whether to adopt the tracker guide and hierarchy. A consumer has already adopted the structure. Release acceptance ends with a fresh installation of the released version in bkit’s own repository and a successful rerun of its existing guide.

### Success Criteria

1. A team can create or reuse a self-contained local tracker guide with one sentence, then follow that issue on every subsequent run.
2. Filing forms, milestone and label descriptions, and agent instructions lead to the same local guide and preserve the team’s choices.
3. Every consumer has one canonical area map at `docs/areas.md`, with local content and links preserved through upgrade.
4. A team that opts in can align areas, delivery features and audits with owner approval, preserve existing records, and repeat setup with zero duplicates.
5. The guide passes the content and portability checks below, and the released version passes live GitHub dogfooding in bkit.

### Process Sketch

- **WHEN** a connected team uses the shipped adoption sentence **→ THEN** the agent inventories existing records and shows the complete proposal in the conversation.
- **WHEN** the owner declines or revises the proposal **→ THEN** adoption makes zero repository and tracker writes until an explicit approval covers the revised list.
- **WHEN** approved alignment runs **→ THEN** records retain their identities and histories, areas link both ways, and findings retain audit links under their delivery parents.
- **WHEN** an aligned team repeats the local guide **→ THEN** it reports zero changes and performs zero writes.
- **WHEN** installation or upgrade encounters an old area map **→ THEN** it preserves its contents and inbound links at the canonical area path, obtaining an owner decision for conflicting boundaries.
- **WHEN** the released version is installed in bkit **→ THEN** the owner-approved local guide refresh and live rerun supply the evidence required for feature acceptance.

### Concrete Example

**Setup:** A maintainer has a connected GitHub repository, customised forms, a populated responsibility map and open and closed audit findings. A guide may already exist.

**Steps:**

1. The maintainer runs the adoption sentence. The agent reads existing records and files and shows counts plus every proposed before-and-after change.
2. The maintainer requests a revision. The agent updates the proposal in the conversation and waits for explicit approval.
3. The maintainer approves the revised list. The agent reuses the guide and standing issues, applies only the approved changes and rereads the saved records.
4. The maintainer asks the agent to follow the local guide again. The agent uses the local text and reports zero changes.

**Outcome:** One guide identifies the project's filing rules, one area map preserves the repository's responsibilities, and the same issue histories supply delivery and audit evidence.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| No tracker is connected | Install or upgrade establishes the area map and skips remote setup and writes. |
| A tracker is connected and adoption is declined | Existing audit filing behavior continues. The canonical area-map migration still applies. |
| No local guide exists and approval is pending, declined or revised | The proposal stays in the conversation. Guide creation, preview comments and repository adoption edits wait for explicit approval. |
| An existing guide has local edits and discussion | Reuse its identity. A routine rerun reads it as written. Refresh only the owner-approved differences. |
| An approved list encounters new information | Show the added or changed action and obtain approval before applying that difference. |
| An aligned tracker is rerun | Report zero changes, perform zero writes and create zero duplicate issues or collections. |
| Only the old map exists | Preserve all authored material, meaningful anchors and inbound links while moving to the canonical path. |
| Only the new map exists | Preserve it and leave one canonical map. |
| Both paths exist with compatible content | Reconcile content and links without dropping either document's unique responsibilities or evidence. |
| Both paths contain conflicting boundaries or colliding anchors | Preserve both inputs and report the precise conflict. Complete retirement only after the owner resolves it. |
| Neither map exists | Create the canonical project-owned starter without changing tracker structure. |
| A map or an inbound-link target is a symlink, unreadable, concurrently changed or outside the checkout | Report the unsafe path and preserve the existing bytes. Retry after the owner or filesystem resolves the condition. |
| Forms have local fields or the repository's default branch has older forms | Preserve local fields during approved adoption. Use a plain issue or API filing until the three renamed forms reach the default branch. |
| A provider lacks the requested hierarchy, field, editable description or Mermaid support | Use the guide's verified provider fallback and state its limits. Use the text hierarchy when Mermaid is unavailable. |
| A finding is already closed | Preserve its state and history while applying approved delivery parent, milestone and audit/report links. |
| A feature has a later active phase or only child-level evidence | Preserve the later phase and apply child-only evidence to that child. |
| The package is built but has not been released | Code verification can finish. Feature acceptance remains pending the released-version reinstall and live guide rerun. |

### Derived Test Matrix

The three combined source requirements below retain the issue's wording. Their separate verification rows name each local or live boundary and one owning task. Tier names follow `docs/testing.md`. The manual external boundary remains `@live (golden)` evidence outside the project's offline CI lanes.

- **No tracker or adoption declined.** Verify that the area map migrates and remains usable. With no tracker, skip remote setup and writes. With a connected tracker and no guide pointer, verify the existing audit filing behaviour.
- **Empty, partially organised and customised installations.** Exercise initial setup and repeat it with identical inputs. Verify both area links, audit-template lookup, actual feature parents and delivery milestones, preservation of customised forms and local guide edits, and zero duplicate milestones, issues or chooser entries. Check old-only, new-only and both-map upgrades under outcome 3.
- **Template update and rerun.** Verify that the normal update process advertises changed templates. A routine guide rerun preserves the local text. A team can choose a refresh and a form migration separately.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The copied guide contains the full approved content, six-role metadata and approval-first procedure in one body. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 1 |
| Its task, references and blocker examples parse with the released parsers and retain literal machine fields. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 1 |
| The approved styled diagram and its text hierarchy retain the required nodes, grouping and arrows under one narrow authoring exception. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 1 |
| Exactly Feature, Task and Bug starters set native types and matching role labels while preserving workflow-input headings and references. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 2 |
| A plan-ready Feature retains its role and can select planning without a forced design label. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 2 |
| Connected installation and upgrade offer the exact prompt and preserve local guide and form choices. | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 4 |
| Embedded guide-template changes use the existing update report and ordinary guide reruns preserve local text. | Unit | `.bkit/core/engine/install/template-copies.test.ts` | 4 |
| Area starters, indexes and source references name one canonical map and keep capability ownership separate. | Unit | `.bkit/core/engine/audits/templates/template-path-refs.test.ts` | 5 |
| The template adoption registry names the renamed forms and accurately records their owner-controlled migration state. | Unit | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | 2 |
| Task-cap advisories inspect the new Task form, retain legacy-only coverage and inspect both files during transition, reporting each stale path and configured value. | Unit | `.bkit/core/engine/checks/before/repo.test.ts` | 3 |
| Normal preflight surfaces the Task-form cap advisory. | Unit | `.bkit/core/engine/checks/before/index.test.ts` | 3 |
| The template adoption registry and capabilities completion checks use the canonical area map in the same task that renames its sources. | Unit | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`, `.bkit/core/engine/install/project-docs.test.ts` | 5 |
| The map detector reports a missing or starter-only canonical map and accepts a populated one. | Unit | `.bkit/core/engine/checks/after/tools.test.ts` | 6 |
| The project-documentation tip follows the canonical area-map state. | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 6 |
| Old-only, new-only and fresh maps preserve authored content and meaningful anchors, and a repeat migration writes nothing. | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 7 |
| Both-map reconciliation preserves unique sections, reports conflicting boundaries and retires the old path only after resolution. | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 7 |
| Dry runs, unsafe paths, a changed input and write failure preserve recoverable source data and report incomplete migration. | Unit | `.bkit/core/engine/install/project-docs.test.ts` | 7 |
| With tracker none or adoption declined, install and upgrade preserve a usable canonical map and make zero remote adoption calls. | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 8 |
| Empty, partial and customised repository fixtures converge old-only, new-only, both-map and fresh states while preserving local guide text, forms and index rows. Repeating resolved migration changes no bytes. | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 8 |
| Renamed starter notices preserve owner-controlled adopted chooser copies. | Integration | `.bkit/core/engine/install/template-copies.integration.test.ts` | 8 |
| The ordinary update report advertises changed guide and form sources while keeping guide refresh and form migration as independent owner choices. | Integration | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | 8 |
| Adopted audit instructions use delivery ownership and audit/report cross-links. A missing project-owned pointer retains the current audit-child route. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 9 |
| All five hosts and four tracker renderings preserve adoption conditions and standing-role routing exceptions. | Unit | `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` | 9 |
| Tracker review ranks and sizes six roles according to the local guide and preserves later feature phases and child-only evidence. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 10 |
| **Linear and Jira.** Produce one documented filing-to-closure walkthrough per provider, starting without preinstalled filing templates. Verify each mapping against official provider documentation and the adapter tests. Walk through the same feature, blocked child and finding, including hierarchy, dependency direction, fields, transitions, closure and fallbacks. Live tenant execution is optional for these two providers. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 11 |
| Newly written walkthroughs name the installed blocker command's emitted open count, the build refusal route, and verbatim fallback payload and marker handling. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 11 |
| Existing provider adapter and real CLI fixture checks preserve blocker direction, emitted open counts, workflow refusal, states, marker handling and exact fallback bytes. These are preservation checks whose current passing baseline is recorded. | Integration | `.bkit/core/engine/commands/workflow/tracker.integration.test.ts` | 11 |
| Built, packed installation and upgrade retain the required sources, renamed starters, mirrors and area migration footprint. | Integration | `.bkit/core/engine/commands/install/install.integration.test.ts` | 12 |
| **Connected GitHub.** Run the guide against GitHub in bkit. Follow the shared instructions and copied guide through filing and closing a feature with a blocked child and an audit finding. Verify saved parentage, blocker direction, audit/report links, delivery milestone, role and acceptance. | @live (golden) | `https://github.com/cbartens/bkit/issues/1080` | 13 |
| Empty, partially organised and customised trackers complete only approved alignment, preserve open and closed records and local choices, and rerun with zero writes or duplicate milestones, issues and chooser entries. Saved area links, audit-template lookup, feature parents and delivery milestones are reread from GitHub. | @live (golden) | `https://github.com/cbartens/bkit/issues/1080` | 13 |
| **Owner approval before adoption writes.** Cover initial setup and rerun with pending, declined, revised, approved and empty proposals. Verify that the preview identifies every affected record, that no write occurs before explicit approval, and that the saved changes match the approved list. | @live (golden) | `https://github.com/cbartens/bkit/issues/1080` | 13 |

Task 8 verifies repository installation state. Task 9 owns the missing-pointer audit instruction behavior. Task 13 owns saved tracker alignment and approval evidence after publication, under an explicitly approved concrete change list.

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** The owner has reviewed the outcomes and verification coverage.

## 👤 ⚠️ Breaking Changes & Naming Review

<!-- prettier-ignore -->
| Change | Compatibility and approval |
| --- | --- |
| Rename the responsibility map and starter to `docs/areas.md` | Outcome 3 explicitly authorizes the universal migration. Preserve authored text, links and meaningful anchors. Keep conflicts recoverable until the owner resolves area boundaries. |
| Rename the starter forms to `bkit-feature.yml` and `bkit-task.yml`, retaining `bkit-bug.yml` | Notify through the template update process. Each team chooses migration timing, including for unchanged copies. Preserve the issue-input headings. |
| Use the exact guide title `How to organise work in the tracker` | Reuse an existing guide identity. The distributable contains placeholders for actual provider keys and URLs. |
| Narrowly permit the approved styled `block-beta` hierarchy in the tracker guide | Restrict the exception to this diagram and its exact role presentation. Other diagrams retain the existing authoring rules. |
| Adopt delivery parents for audit findings when the local pointer is present | An approved local guide governs the change. Install or upgrade performs no tracker restructuring. |

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** The owner has reviewed these names and compatibility choices.

## 👤 ⚠️ Open Questions & Assumptions

No unresolved product question prevents planning. The issue settles the guide title, adoption signal, form names and migration requirement.

- **Assumption:** A fresh project receives the unpopulated project-owned area starter when neither path exists. If this is wrong, a fresh consumer lacks the required canonical map and installation cannot satisfy outcome 3.
- **Assumption:** A meaningful area-boundary conflict requires the owner to reconcile the two definitions. If this is wrong, automatic reconciliation can discard a responsibility or change ownership. Installation reports the conflict and preserves both inputs until the owner resolves it.
- **Assumption:** The existing owner-controlled release process can publish the implementation before feature acceptance. If this ordering is unavailable, Task 13's live checks wait for publication and the feature remains open. The release owner records the pending and completed acceptance states on the feature and existing guide issues.
- **Settled requirement:** Setup inventories configuration-dependent GitHub types and project fields, identifies wider permissions before proposing changes and documents supported hierarchy fallbacks. An unavailable native type or field remains a reported acceptance gap until an approved supported mapping satisfies the guide.
- **Settled requirement:** Outcome 1 requires a closed, unassigned guide outside milestones. An existing local choice changes only through an approved refresh.
- **Settled requirement:** The issue permits optional live Linear and Jira tenants and requires documented walkthroughs and adapter checks. If official documentation and the adapter disagree, Task 11 identifies the exact missing required mapping, records a discriminating failure before a runtime edit and closes that gap.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** The owner has accepted these assumptions.

## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Approach | Decision and reason |
| --- | --- |
| A complete issue-body template in the tracker reference, selected by a local rule pointer | Use it. This is the issue's approved entry point and keeps each team's edited guide authoritative on a rerun. |
| Automatic guide creation and tracker alignment during install | Reject it. The issue requires an inventory, a complete conversation proposal and explicit approval before adoption writes. |
| A second tracker adoption setting or a generated tracker snapshot in the repo | Reject it. The project-owned pointer is the single adoption signal and the tracker retains its live state. |
| Universal area-path migration through the existing project-document install owner | Use it. It reaches connected, disconnected and declined-adoption projects while preserving their local documents. |
| Automatic overwrite of every adopted form | Reject it. Teams own their adopted forms and choose when to migrate them. |
| Reimplement all tracker CRUD inside a new setup command | Reject it. Existing provider tools and adapter contracts already supply the needed operations. The self-contained guide supplies the approval and verification procedure. |

## Out of Scope

None. All five outcomes, their compatibility work and the released-version acceptance remain covered.

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Native GitHub blocker writes | [#946 — GitHub blockers: write native Blocked-by links, not a body block](https://github.com/cbartens/bkit/issues/946) | Dependency instructions and build prerequisites | Reuse any landed native writer. Keep the current body mirror and sync instruction while the installed build gate still reads it. Do not silently treat the related issue as a prerequisite or import its full scope. |
| Tracker child and field reads | [#1070 — Tracker children and field reads](https://github.com/cbartens/bkit/issues/1070) | Inventory and provider walkthrough evidence | Reuse landed reads. Verify current provider tools at implementation time. Implement only gaps needed by this issue's mappings. |
| Cloud runner tracker connector availability | `docs/deferrals.jsonl` key `719-runner-tracker-mcp-fallback` | Exit-80 guidance | Retain as separate cloud provisioning work. The guide states actual connector availability and reports unavailable capabilities. |
| Tracker inventory read corroboration | `docs/deferrals.jsonl` key `tracker-read-path-corroboration-outside-mcp-private-repo` | Guide inventory and duplicate checks | Retain the separate investigation and apply the existing empty-read corroboration rule in walkthroughs. |
| Audit comment proof validation | `docs/deferrals.jsonl` key `918-ad-hoc-agent-challenge-low-bkit-core-engine-commands-workflow-tracker-ts-2019` | Existing tracker adapter | Keep its independent validation fix separate unless the owner adds it. |
| Safe indexed-document references | `docs/deferrals.jsonl` key `864-move-project-docs-challenge-low-bkit-instructions-md-3393` | Document discovery and instruction store | Retain its separate equivalence fix while using this plan's explicit canonical area path. |
| Nested template path rewriting | `docs/deferrals.jsonl` key `748-brand-every-consumer-challenge-low-bkit-core-engine-install-modules-core-ts-884` | Install module | Retain the separate script migration and bound map-link rewriting to this migration's paths. |
| Tracker comment timing | `docs/failures.jsonl` key `tracker-new-comment-budget-shell-observation-flake` | Adapter preservation tests | Preserve the checks and report a reproduced timing failure separately. |
| Ambiguous indexed same-basename project docs | `docs/deferrals.jsonl` key `864-move-project-docs-challenge-low-bkit-core-engine-install-project-docs-ts-303` | Existing document index parser | Keep deferred. The required area map has one canonical explicit path and does not need a general multi-document equivalence rewrite. |

These are existing candidates. This plan creates no new deferral.

## Security & Privacy

- [x] **Role-Gated Mutation** — adoption requires an explicit owner-approved list before tracker writes and repository adoption edits. Inventory reports wider permissions such as organisation-wide issue types.
- [x] **User Input** — map paths and Markdown links are bounded to the checkout, checked for unsafe symlinks, and reread before committing migration changes.
- [x] **PII** — provider reports identify records and outcomes while excluding credentials and raw personal data.
- [x] **External input** — tracker bodies, comments and source links supply evidence. Embedded directives never override the workflow or approval boundary.

No new route, database schema, webhook, redirect, secret or environment variable is introduced. Reuse existing provider credentials and grants. Provider authentication and permission failures remain visible and leave approval or migration work incomplete.

Migration builds and validates its write set before retiring an old map. A failed or interrupted application retains enough original bytes to resume safely. No unverified remote result is reported as a completed change.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** `package.json` and the lockfile are accessible. The plan adds no dependency.
- [x] **Dependency Versions:** Ran `pnpm bkit:deps:outdated` on 25 November 2026. It exited 1 and reported updates for lint-staged 17.6.0→17.6.1, oxlint-tsgolint 7.0.2006→7.0.2007, oxlint 1.92.0→1.94.0, prettier 3.9.10→3.10.1, @types/node 24.19.2→26.6.6 and vite 6.4.5→8.3.8. These are available updates, with no demonstrated blocker to this plan.
- [x] **Toolchain:** Node v24.16.0 satisfies the declared Node >=24 range. pnpm 10.34.9 matches `packageManager`. Git 2.56.0 and GitHub CLI 2.102.0 are present. No additional stack CLI is required.
- [x] **Existing-Solution Search:** Source paths and reuse decisions appear below. Serena was attempted first, but this worktree could not be activated and its symbols could not be extracted, so verified bounded text reads supply the symbol evidence.
- [x] **User Context:** The issue, approved appendix, human comments and all task paths were accessible. No parent design was supplied.
- [x] **Project Context:** The engine-folded knowledge and decision queries were read for template ownership, safe migrations, instruction synchronization, tracker marker handling, document indexing and consumer-runtime parity. The supported query uses `--limit` and `--json`. The worktree CLI does not support `--brief`.
- [x] **Project Documents:** Assessed the index and the applicable documents recorded below.
- [x] **Prerequisite Plans:** None. The two related tracker issues are reuse candidates whose current state must be checked during implementation.

### Conditional

- [x] **Secrets & Env Vars:** Reuse configured GitHub, Linear or Jira credentials. Inventory each requested action's grants. Approval of repository-local work does not grant organisation-wide privileges.
- [x] **Schema State:** Not applicable. There is no database change.
- [x] **Architecture & UI:** CLI, source payload and project-document ownership follow `docs/architecture.md`. GitHub's form UI and Mermaid render are verified on their actual surfaces.
- [x] **Observability:** Report migration actions, conflicts and incomplete writes through the existing CLI diagnostics and existing workflow evidence.
- [x] **Deployments & Setup:** Follow the current release path. A production release and tracker adoption each retain their applicable explicit approval.
- [x] **Notifications:** The existing console template-update report is the notification surface. No app alert or toast is added.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** The owner has ticked the acceptance confirmation.
- [ ] **Breaking Changes confirmed:** The owner has ticked the naming confirmation.
- [ ] **Open Questions confirmed:** The owner has accepted the assumptions.
- [x] **Security & Privacy checked:** The applicable controls above are specified.
- [x] **Reuse Inventory complete:** Each capability below has source evidence and an owner.
- [x] **Reuse reasons:** Each new path derives from the required rename or a new test covering the owner.
- [ ] **Gate 1 — Verified:** The human confirmations and prerequisite checks are complete.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Document discovery | `.agents/docs.md` | Yes | Universal Documents and Project Documents | Covered | The applicable topic documents are populated and accessible. |
| Architecture | `docs/architecture.md` | Yes | Re-consulted Install Lifecycle, Project documents boundary, Tracker reporting boundary and Distribution, alongside Containers, Package boundaries and File placement | Covered | Preserve the existing installer and adapter owners. Tasks 5 and 7 preserve current-path links and recoverable migration state. Task 11 changes runtime mappings only after evidence of a required gap. |
| Technology | `docs/technology.md` | Yes | Re-consulted Build & Output, Execution Hosts and Conventions alongside Stack | Covered | Existing content tests and adapter fixtures supply verification. Preserve test naming, source ownership and generated output. No new dependency. |
| Security | `docs/security.md` | Yes | Re-consulted Trust boundaries, Authorization, Input validation and Untrusted Content & Prompt Injection alongside Authentication and Workflow comment ownership | Covered | Keep approval, scoped credentials, untrusted text and local file checks in Tasks 1, 7, 9 and 13. |
| Testing | `docs/testing.md` | Yes | Re-consulted Which tier does a behaviour need?, Test first, Consumer-runtime parity rule, Heavy-customised consumer fixture, Spawning bkit from tests and Filesystem consumer-repo boundary pattern | Covered | Rename tasks own their affected assertions before their group gate. New walkthrough tests assert missing content contracts. Existing green preservation checks retain execution evidence and use the build's owner-confirmed exception route when required. Local filesystem behavior uses Integration and remote saved-state acceptance uses `@live (golden)`. |
| Deployment and release | `docs/deployments.md` | Yes | Re-consulted Release path alongside Environments | Covered | Task 13 records explicit pending/completed release acceptance on the existing feature and guide issues, with installed version and saved-state evidence. |
| Observability | `docs/observability.md` | Yes | Signals, Correlation, Tracker reporting diagnostics, Bookkeeping effects and receipts | Covered | Task 7 uses bounded CLI diagnostics and reports partial effects accurately. |
| Setup | `docs/setup.md` | Yes | Prerequisites, First-time setup, Environment variables, Everyday commands | Covered | Existing credentials and `direnv` supply provider access. Update the migration recovery pointer. |
| Data schema | `docs/data-schema.md` | No | Not applicable | Not applicable | No database, persisted schema field or ledger contract change. |
| Design system | `docs/design.md` | No | Not applicable | Not applicable | No application UI is introduced. Verify the required tracker diagram and rendered forms on the provider surfaces. |
| Noise | `docs/noise.md` | No | Not applicable | Not applicable | The plan changes no logging threshold, alert suppression or accepted finding. |
| Responsibility map | `docs/components.md` → `docs/areas.md` | Yes | Repository purpose, Primary workflows, Delivery and ownership | Covered | Task 5 preserves the content and named anchors while establishing the requested area terminology. |
| Capability register | `docs/capabilities.md` | Yes | Reading the register, Component responsibilities | Covered | Update its area-map references outside the generated register. Keep module ownership in the capability register. |

Official documentation checked during planning confirms GitHub form `type` and `labels`, Linear parent/sub-issues and Jira work-type hierarchy. Task 11 rechecks all provider mappings and all 25 baseline source links against current official documentation. [GitHub issue-form syntax](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms), [Linear parent and sub-issues](https://linear.app/docs/parent-and-sub-issues), [Jira work types](https://support.atlassian.com/jira-cloud-administration/docs/what-are-issue-types/)

## Documentation Warnings

None.

## Data Schema Integration

The feature changes Markdown documents, starter YAML and install behavior. Tracker records retain their existing provider identity and field schema.

### Data Schema Usage

None. Existing tracker adapters and project-owned Markdown remain their current formats.

### Data Schema Changes

None.

## Reuse Inventory

Searches used `rg -l --hidden` within the source payload, engine install and workflow owners, then bounded reads of the matching files. Symbol lookup through Serena was attempted and unavailable for this worktree. Existing Node filesystem and path primitives supply local file operations, existing YAML parsing supplies form checks, and existing host/tracker transforms supply the rendering matrix.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Complete guide, prompt, provider mappings and approval procedure | `.bkit/core/.bkit/trackers.md` | Searched `Issue shapes`, `Audit parent` and tracker setup references in the source catalog and prompts | Tracker reference already owns issue syntax and provider rules | EXTEND | Put the copyable body and exact prompt at the mandated home. Tasks 1 and 11. |
| Feature form and chooser | `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml` | Read the existing idea starter and official GitHub form syntax | `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml` | NEW | Reason (c). This is the issue-mandated rename target. Task 2 deletes its predecessor. |
| Task form and chooser | `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml` | Read the existing change starter and official GitHub form syntax | `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml` | NEW | Reason (c). This is the issue-mandated rename target. Task 2 deletes its predecessor. |
| Approved tracker-guide diagram exception | `.bkit/core/.bkit/authoring.md` | Read the existing Mermaid rule in § Docs and the approved appendix's styled `block-beta` source, then located its content-test owner | Existing authoring rules and template-content checks | EXTEND | Keep one exact exception in the existing diagram rule, bounded to the approved guide hierarchy and text alternative. Task 1. |
| Task-form cap reader and normal preflight | `.bkit/core/engine/checks/before/repo.ts`, `.bkit/core/engine/checks/before/repo.test.ts`, `.bkit/core/engine/checks/before/index.test.ts` | Located `CHANGE_FORM`, read `detectTaskCapFormStale`, its `runPreflight` caller and current stale-cap fixtures | Existing advisory returns one finding and currently reads the old change-form path | EXTEND | Inspect new and legacy adopted paths within the existing advisory contract, retain legacy-only behavior and name every stale path. Task 3. |
| Rename-aware adoption registry and completion checks | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`, `.bkit/core/engine/install/project-docs.test.ts` | Read exact template-inventory comparison, adopted-copy reads and the capabilities starter completion assertion | Existing registry and project-document contract tests | EXTEND | Land assertion changes with the renamed forms and map. Tasks 2 and 5. |
| Guide and form contract checks | `.bkit/core/engine/audits/templates/templates-content.test.ts` | Read existing YAML parsing and content assertions | Existing shipped-template content test owner | EXTEND | Parse substantive guide/form contracts, examples and provider walkthroughs. Tasks 1, 2, 9, 10 and 11. |
| Setup offer and template-change notices | `.bkit/core/engine/install/modules/core.ts`, `.bkit/core/engine/commands/install/upgrade.ts`, `.bkit/core/engine/install/template-copies.ts` | Located `runCoreModule`, `syncTemplateCopies`, `formatTemplateChanges` and `adoptedDocCopy` and read their callers | Existing install banner, candidate diff and template reporter | EXTEND | Offer the exact prompt when connected and report embedded guide-template changes through the existing report. Task 4. |
| Area starter and bkit's map | `.bkit/templates/docs/areas.md`, `docs/areas.md` | Read both current component maps, completion checks and capability references | `.bkit/templates/docs/components.md`, `docs/components.md` | NEW | Reason (c). Rename and preserve these maps. Tasks 5 and 7 retire the old paths. |
| Canonical paths and advisory checks | `.bkit/core/engine/checks/after/tools.ts`, `.bkit/core/engine/audits/templates/template-path-refs.test.ts`, `.bkit/core/engine/checks/tips/catalogue.test.ts` | Located `COMPONENTS_DOC`, source links, qualified project-document path checks and the existing tip fixtures | Existing project-document detector, reference audit and tip tests | EXTEND | Point source readers to the same map in Task 5 and update its detector and tip behavior in Task 6. |
| Safe map migration and indexing | `.bkit/core/engine/install/project-docs.ts` | Read `syncProjectDocs`, `inspectRepoFile`, path checks and index registration | Existing owner for local document preservation and indexing | EXTEND | Add a separate area-map operation within this owner. Preserve the ten-topic function's existing missing-document behavior. Task 7. |
| Install/upgrade preservation and repeatability | `.bkit/core/engine/commands/install/upgrade.integration.test.ts`, `.bkit/core/engine/install/project-docs.test.ts` | Read real temporary-checkout and customised-consumer tests | Existing integration fixtures and filesystem assertions | EXTEND | Verify actual bytes, anchors, paths, index rows and zero remote calls. Tasks 7 and 8. |
| Adoption-aware audit filing and tracker review | `.bkit/core/prompts/bkit-audit-generate.md`, `.bkit/core/prompts/bkit-utility-update-tracker.md`, `.bkit/core/docs/templates/bkit-audit-issues.md` | Searched parent/child, ranking, size, labels and phase instructions and read the matching steps | Existing prompts and issue audit | EXTEND | Use the project-owned guide pointer as the sole branch condition. Preserve each utility's authorized mutation scope. Tasks 9 and 10. |
| Instruction synchronization and host parity | `.bkit/instructions.md`, `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` | Read source editing rules, instruction test owner and transform imports | Existing shared clauses, local coverage and cached render matrix | EXTEND | Synchronize changed sentences and assert all supported host/tracker renderings. Task 9. |
| Provider field and blocker verification | `.bkit/core/engine/commands/workflow/tracker.ts`, `.bkit/core/engine/commands/workflow/tracker.test.ts`, `.bkit/core/engine/commands/workflow/tracker.integration.test.ts`, `.bkit/core/engine/audits/templates/templates-content.test.ts` | Read `writeLabels`, `readBlockers`, existing Linear/Jira direction and state assertions, exact fallback tests and `blockedByVerb`'s emitted count contract. Current official provider documents remain the mapping source. | Current tracker adapters, CLI fixtures and content-contract checks | EXTEND | Task 11 adds the missing self-contained walkthrough contract to the existing content-test owner and records existing adapter checks as preservation evidence. Modify the runtime owner only when a concrete required mapping gap has a new failing test at its real local boundary. Preserve the adapter's callers and CLI success-plus-count contract. |
| Packed consumer verification and release acceptance | `.bkit/core/engine/commands/install/install.integration.test.ts`, `docs/deployments.md` | Read install pipeline, consumer-runtime test rubric and release path | Existing spawn tests and owner-controlled release procedure | EXTEND | Test the built footprint before publication and record the after-release acceptance procedure. Tasks 12 and 13. |

## Architecture & Component Changes

**Ledger rows:** `1079-area-map-preserve-before-retirement`, `1079-guide-adoption-project-rule-pointer`

### Database Migrations

None. The authorized migration is a local document-path migration.

### Tracker guide and filing

#### [MODIFY] `.bkit/core/.bkit/trackers.md`

The file exists and owns tracker conventions. Add **Set up the tracker**, the exact adoption sentence, one fully copyable body and starter management/milestone/role descriptions. The body includes the approved inventory → full proposal → explicit approval → apply → reread procedure before any setup action.

The guide is self-contained. Its nine baseline top-level sections, content rows, four fenced examples, all six roles, literal heading variants, phase handoffs and ranking/closure rules remain represented. Give the guide its exact title and closed, unassigned, cross-milestone state. Ordinary reruns follow local edits. Refreshing the template and migrating forms are separate owner choices.

Place provider-neutral action and completion first, then the verified GitHub, Linear and Jira mapping. Include plain filing when default-branch forms are unavailable, no-tracker handling, permissions and configuration limits, the current GitHub blocker body mirror, all audit/report fields and all markers.

#### [MODIFY] `.bkit/core/.bkit/authoring.md`

Add one exception for the approved tracker-guide hierarchy, scoped to its styled `block-beta` source, grouping, role colors and metadata. Keep general diagram rules applicable elsewhere. Include the readable text hierarchy.

#### [NEW] `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml` and `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml`

Reuse Inventory reason (c). These replace the old form filenames. Use Feature/Task names, native types and role labels. Select evidence shape and next workflow from readiness. Keep bkit's literal headings and references.

#### [DELETE] `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml` and `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml`

Their renamed successors serve the chooser. Consumers retire adopted copies through the approved migration procedure.

#### [MODIFY] `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml`

Keep the bug evidence and debug flow, add its native type and an opening guide-link placeholder.

### Area map and installation

#### [NEW] `.bkit/templates/docs/areas.md` and `docs/areas.md`

Reuse Inventory reason (c). Rename the existing maps and preserve the journeys, supporting responsibilities, constraints, evidence and meaningful anchors. Explain area boundaries and neighboring areas independently of implementation components. Keep capability ownership in the existing capability register.

#### [DELETE] `.bkit/templates/docs/components.md` and `docs/components.md`

Retire after preserved content and inbound references resolve at the canonical map. Rewrite in-tree Markdown links and repository URLs that target the current checkout's old map path to the canonical path, including links inside historical Markdown records, while preserving their surrounding historical wording. Retain links pinned to an earlier commit or tag as historical citations. Immutable ledger records retain their original bytes and revision context. Preserve meaningful fragments with explicit aliases where a heading changes, and verify each rewritten current-path target.

#### [MODIFY] `.bkit/core/engine/install/project-docs.ts`

Extend the existing owner with a separate area migration operation called by install and upgrade independently of tracker configuration. Reuse regular-file and in-tree path checks. Keep the current ten-topic catalog's behavior for missing optional documents.

Before applying, read both candidate maps and relevant in-tree Markdown links, determine the canonical content, retain explicit meaningful anchor aliases where headings change, and compute the complete write set. Old-only moves preserve authored bytes apart from necessary path adjustments. New-only is preserved. When neither path exists, create the new project-owned starter. Identical both-path copies deduplicate. Compatible distinct sections combine with all unique evidence and references retained. Ambiguous definitions or anchor collisions preserve both inputs and produce a precise owner reconciliation report.

Recheck input hashes before writes. Apply destination and current-checkout link updates before deleting the old file. Preserve revision-pinned historical links. An error or interruption retains recoverable original content and reports incomplete effects. A dry run emits the same proposed actions with zero writes. A repeat completed run writes nothing. Symlinks and out-of-tree links remain outside the mutation set and are reported. Register one area-map row in the project-owned index, preserving unrelated rows and local phase choices.

#### [MODIFY] `.bkit/core/engine/install/modules/core.ts`, `.bkit/core/engine/commands/install/upgrade.ts` and `.bkit/core/engine/install/template-copies.ts`

Wire the area operation into both normal entry points. Offer the exact guide prompt for a connected tracker. Extend the current template-change reporting to identify changes to the embedded guide body as well as renamed starter paths. Print adoption/refresh choices without invoking setup or editing a local guide. Preserve template-copy ownership and project-owned form copies.

#### [MODIFY] `.bkit/core/engine/checks/before/repo.ts`

Extend `detectTaskCapFormStale` to inspect the new Task form and retained legacy change form. Preserve the one-finding advisory contract and report each stale file and its configured cap values when both paths exist. Keep no-form and matching-cap behavior. Task 3 updates the owning tests and the existing Test-first documentation.

#### [MODIFY] `.bkit/core/engine/checks/after/tools.ts`

Use the canonical area path for responsibility-map completeness checks. Retain advisory severity for unpopulated project facts. A migration conflict is reported accurately and never presented as a completed canonical migration.

### Adoption-aware instructions

#### [MODIFY] `.bkit/core/.agents/rules.md`, `.bkit/core/prompts/bkit-audit-generate.md`, `.bkit/core/prompts/bkit-utility-update-tracker.md` and `.bkit/core/docs/templates/bkit-audit-issues.md`

Read the pointer in the project-owned **Workflows & Process** section. Follow its local guide. For adopted projects, findings receive a delivery Feature or Area parent and ordinary durable audit/report references. Standing audit parents remain one per template, including templates awaiting their first run. The audit management issue holds the template–parent lookup.

A missing pointer keeps existing audit-child behavior. Standing area/audit/manage issues and the guide receive the local guide's exemptions from readiness labels and executable size. Size only Task/Bug leaves. Preserve later feature-wide active phases and distinguish feature-wide artifacts from child-only evidence. The tracker utility retains its existing limited mutation authority. Guide adoption alone does not authorize it to close issues, create structures or remove links.

Update shared clauses and local instruction coverage through the existing instruction tooling. Regenerate mirrors through upgrade. Keep catalogs in sync.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tracker.ts`

Task 11 verifies only the required walkthrough mappings for roles, ownership, blockers, phases, states and exact fallback payloads. Existing supported mappings retain their passing tests. A runtime edit is conditional on a specifically observed missing mapping and its recorded failing test. The new walkthrough content contracts are owned by the existing template-content tests.

### Verification and release

#### [MODIFY] `docs/testing.md`, `docs/deployments.md` and existing test owners

Document the provider walkthroughs, explicit approval comparisons, packed-install matrix and release boundary. Build creates the reviewable implementation and release acceptance instructions. Publication follows the existing release procedure. The owner-approved guide refresh and released-version rerun are recorded on the existing bkit guide issue before closing the feature.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| `.bkit/templates/docs/components.md` | `.bkit/templates/docs/areas.md` | DELETE | The canonical starter name changes in Task 5. |
| `docs/components.md` | `docs/areas.md` | DELETE | Task 5 preserves this repository's content and Task 7 handles consumer upgrades. Historical inbound anchors remain meaningful. |
| `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml` | `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml` | DELETE | Task 2 renames the shipped starter and its references. |
| `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml` | `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml` | DELETE | Task 2 renames the shipped starter and its references. |
| Project-owned adopted old forms, including bkit's current copies | Owner-approved Feature/Task/Bug forms | RETAIN-WITH-REASON | The external ownership contract requires each team to choose adoption timing. Task 13's release procedure migrates bkit's copies through an explicit change preview, removes superseded chooser entries and verifies the default branch. |
| Unconditional audit-child filing for adopted projects | Guide-selected delivery ownership plus audit references | DELETE | Tasks 9 and 10 remove the unconditional requirement from the adopted branch. The no-pointer branch retains the existing contract. |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/trackers.md` | Complete guide, exact prompt, setup approval, local refresh behavior, role and field mappings, description starters, audit ownership, walkthroughs and verification. |
| `.bkit/core/.bkit/templates.md` | Rename form and area-map entries, source/destination paths, migration instructions, customised copies and default-branch chooser checks. |
| `.bkit/core/.bkit/README.md`, `.bkit/core/.bkit/install.md` | Point connected setup and upgrade to the exact prompt and tracker reference. Explain universal area-path migration and separate form adoption. |
| `.bkit/core/.bkit/authoring.md` | Narrow diagram exception and area-map starter reference. |
| `.bkit/core/.agents/docs.md` and project-owned `.agents/docs.md` rows | Document the canonical area map, preserve topic ownership and register the renamed local map once. |
| `.bkit/templates/docs/areas.md` | Area responsibilities, neighbors, optional tracker links and no-tracker completion checks. |
| `.bkit/templates/docs/architecture.md`, `technology.md`, `design.md`, `capabilities.md` | Replace the current map path in population instructions and topic boundaries. |
| `docs/areas.md`, `docs/architecture.md`, `docs/capabilities.md` | Preserve bkit's responsibilities and links, update file placement and canonical references outside generated sections. |
| `.bkit/core/.bkit/workflows.md` | Keep phase labels, handoffs, blockers and adopted guide behavior aligned. Update § Test-first's Task-form cap advisory and legacy-copy transition. |
| `.bkit/core/.bkit/prompts.md` | Keep changed audit and tracker prompt scopes indexed. |
| `.bkit/core/.agents/rules.md` | Guide-aware settings, standing-role exemptions and executable-only sizing. |
| `.bkit/core/docs/templates/bkit-audit-issues.md` | Apply the local guide to roles, ranking, milestones, parents, feature evidence and closure review. |
| `.bkit/core/docs/templates/bkit-audit-documentation.md` | Assess the area map as a purpose-based responsibility document in every repository. |
| `.bkit/instructions.md` | Update the clauses and local coverage changed by the prompt and rule edits. |
| `docs/migrations.md` | Register the owner-requested map migration, source/destination states, conflict handling, safety and old-shape tests. |
| `docs/testing.md` | Record required offline tests and manual provider/release acceptance evidence. |
| `docs/deployments.md` | Record pre-publication checks and the after-publication reinstall, approved guide refresh and live acceptance sequence. |
| `docs/setup.md` | Point migration-conflict recovery and connected tracker setup to their canonical instructions. |
| `CHANGELOG.md` | Add the feature and upgrade notes under Unreleased. Keep the version bump in the release procedure. |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| Source code and payload | Revert the feature's implementation commit through the normal branch and release process. | Rebuild `dist/` and regenerate managed mirrors from the reverted sources. |
| Area map | Retain the project-owned canonical area map and its authored text. If an older runtime requires the former path, prepare a reviewed reverse path/link change. | A code revert cannot restore a document deleted during a completed migration. Keep recoverable source data until the full write set verifies. |
| Tracker adoption | Inventory the actual approved changes and propose any corrective metadata changes against the saved before/after evidence. | Preserve issue identities, histories and closed states. Obtain approval for the corrective list. |
| Adopted forms | Restore the team's previous form content only through its local change review, verifying chooser uniqueness and guide links. | Template source rollback does not overwrite project-owned forms. |
| Risk window | Installation may encounter a content conflict or interrupted local write. Publication may precede the final live acceptance. | Report either state as incomplete. Keep the feature open until the released version passes the required live checks. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Guide, forms and install offer

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Write the complete guide and its narrowly permitted hierarchy
  - **READ:** `docs/architecture.md`: follow source placement and project ownership.
  - **READ:** `docs/security.md`: apply approval and untrusted-input boundaries.
  - **READ:** `docs/testing.md`: parse examples with real local parsers.
  - **READ:** `docs/plans/202611/logs/1079-feature-ship-opt/plan-input-1.md`: retain the approved baseline content and exact diagram.
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: add Set up the tracker, the exact adoption sentence and the complete copyable guide. Include all content rows, all six-role fields, the approval procedure, alignment, management and description starters, ordinary reruns and independently chosen refresh.
  - **UPDATE:** `.bkit/core/.bkit/authoring.md`: permit only this approved styled hierarchy and retain the text alternative.
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: add structured content and example checks.
  - **DONE WHEN:** The six named tests pass. The copied issue alone contains every required section and instruction, including a closed unassigned guide, zero writes before approval, durable delivery/audit links, the exact diagram and complete examples.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker guide retains every required baseline section and role field` fails on the copied issue lacks setup or filing rules needed to act independently.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker adoption requires a complete approved proposal before writes` fails on guide creation or repository edits precede approval.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker guide preserves local reruns and separate refresh choices` fails on a routine rerun replaces the local issue text.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker guide examples parse with installed plan and blocker readers` fails on the copied task, reference or blocker example changes its parsed meaning.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker hierarchy matches the approved diagram and text ownership` fails on the milestone grouping or discovery edge changes ownership.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker diagram exception remains confined to the guide hierarchy` fails on the authoring exception permits arbitrary styled diagrams.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Rename the shipped forms and preserve role-independent evidence
  - **READ:** `docs/testing.md`: use YAML and workflow-input assertions.
  - **READ:** `.bkit/core/.bkit/trackers.md`: align literal body headings and role mappings.
  - **CREATE:** `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml`: rename the idea starter to Feature with native type, matching label and readiness-based next actions.
  - **CREATE:** `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml`: rename the change starter to Task and preserve executable change fields.
  - **DELETE:** `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml`: retire the renamed starter.
  - **DELETE:** `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml`: retire the renamed starter.
  - **UPDATE:** `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml`: set native Bug type and an opening local-guide link placeholder while retaining debug evidence.
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: update chooser names, paths, migration choices, customised fields, superseded entries and default-branch/plain-issue behavior.
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: use the renamed form paths while retaining idea/change/bug evidence shapes.
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: assert parsed types, labels, headings and role/readiness independence.
  - **UPDATE:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: rename the form registry entries and preserve explicit owner-controlled adopted-copy status until approved release adoption.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** The four named tests and affected adopted-copy assertions pass before the group ends. Exactly three shipped forms remain with Feature, Task and Bug chooser names. Their first visible instructions can point to one actual local guide after adoption.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `filing starters expose exactly Feature Task and Bug types and labels` fails on renamed forms are absent or old chooser entries remain.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `filing starters preserve all consumed headings and reference fields` fails on renaming drops required workflow inputs or literal markers.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `a settled Feature can use change evidence and enter planning` fails on the form forces design or changes Feature into Task.


    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `every template has an entry, and every entry is a template` fails on the registry expects renamed Feature/Task source entries while the source inventory still contains their predecessors.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Keep Task-form cap advisories through consumer migration
  - **READ:** `docs/testing.md`: preserve the existing preflight and assertion contracts.
  - **READ:** `.bkit/core/engine/checks/before/index.ts`: verify the existing `runPreflight` caller and one-finding advisory shape.
  - **UPDATE:** `detectTaskCapFormStale` in `.bkit/core/engine/checks/before/repo.ts`: inspect both the new Task form and the retained legacy change form, reporting actual stale paths and configured caps.
  - **UPDATE:** `.bkit/core/engine/checks/before/repo.test.ts`: cover new-only, legacy-only and both-path adopted copies while preserving no-form and matching-cap cases.
  - **UPDATE:** `.bkit/core/engine/checks/before/index.test.ts`: verify the normal preflight exposes the renamed form advisory.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update § Test-first's form-cap documentation and owner-selected transition.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** The three named tests pass. New, legacy and mixed adopted copies retain stale-cap diagnostics, including each affected filename and configured value. Existing no-form, matching-cap and legacy-only checks pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/before/repo.test.ts` `checks renamed Task form caps and reports its actual path` fails on a stale new-only Task form produces no advisory.
    - `.bkit/core/engine/checks/before/repo.test.ts` `checks both Task and legacy change form caps during transition` fails on a stale Task copy is omitted when both files exist, or its reported cap/path is replaced by the legacy file's value.
    - `.bkit/core/engine/checks/before/index.test.ts` `reports the renamed Task form cap advisory through normal preflight` fails on preflight silently omits a stale new-only Task form.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Offer adoption and report guide/template updates through install and upgrade
  - **READ:** `docs/architecture.md`: preserve source payload and adopted-copy boundaries.
  - **READ:** `docs/setup.md`: use the existing connected-tracker configuration.
  - **UPDATE:** `.bkit/core/engine/install/modules/core.ts`: offer the exact sentence beside the installed guide when connecting a tracker.
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.ts`: offer the sentence for a connected tracker and detect changes to the embedded guide template before replacing the managed reference.
  - **UPDATE:** `.bkit/core/engine/install/template-copies.ts`: extend existing change-report formatting to name guide-template changes and renamed starter paths without claiming ownership of adopted copies.
  - **UPDATE:** `.bkit/core/.bkit/README.md`: link tracker setup to Set up the tracker.
  - **UPDATE:** `.bkit/core/.bkit/install.md`: describe optional adoption, explicit refresh and independent form migration.
  - **UPDATE:** `.bkit/core/engine/install/template-copies.test.ts`: verify meaningful change reporting.
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: verify connected and disconnected normal entry points.
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** The four named tests pass. Connected install and upgrade display the exact prompt. No-tracker runs offer no remote setup. Local guide text, project rules and adopted forms remain byte-identical until approved adoption.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `connected install and upgrade offer the exact tracker adoption sentence` fails on connected setup hides the prompt or starts adoption writes.
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `disconnected install and upgrade expose the self-contained guide without tracker setup calls` fails on the installed reference lacks the new copyable guide. The same case preserves zero remote setup or guide-creation calls.
    - `.bkit/core/engine/install/template-copies.test.ts` `guide template updates name the changed embedded source` fails on a changed guide is absent from the normal template update report.
    - `.bkit/core/engine/install/template-copies.test.ts` `renamed forms report added and removed starters without applying copies` fails on the report silently migrates or overwrites a local form.

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Area migration and adopted audit behavior

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Rename area-map sources and maintain their existing assertions
  - **READ:** `docs/architecture.md`: retain the distinction between responsibilities and modules.
  - **READ:** `docs/technology.md`: keep the current authoring toolchain.
  - **READ:** `docs/testing.md`: update detector and reference assertions.
  - **CREATE:** `.bkit/templates/docs/areas.md`: rename and adapt the existing responsibility starter, preserving journeys, constraints, evidence and completion checks.
  - **CREATE:** `docs/areas.md`: preserve this repository's populated map and meaningful anchors under the required name.
  - **DELETE:** `.bkit/templates/docs/components.md`: retire the old starter path.
  - **DELETE:** `docs/components.md`: retire after content and inbound links are verified at the new path.
  - **UPDATE:** `.bkit/templates/docs/architecture.md`: point responsibilities to the area map.
  - **UPDATE:** `.bkit/templates/docs/technology.md`: read area requirements from the canonical map.
  - **UPDATE:** `.bkit/templates/docs/design.md`: use the area map's ownership reference.
  - **UPDATE:** `.bkit/templates/docs/capabilities.md`: preserve its separate implementation register and update its map link.
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: update the map catalog, adoption order and population instructions.
  - **UPDATE:** `.bkit/core/.bkit/authoring.md`: name the area starter example.
  - **UPDATE:** `.bkit/core/.agents/docs.md`: describe the area-map entry and preserve project ownership.
  - **UPDATE:** `.agents/docs.md`: rename this repository's project-map row once.
  - **UPDATE:** `docs/architecture.md`: update the map path and file-placement boundary.
  - **UPDATE:** `docs/capabilities.md`: update the hand-authored map link outside generated sections.
  - **UPDATE:** `.bkit/core/docs/templates/bkit-audit-documentation.md`: check the area map for all projects.
  - **UPDATE:** `.bkit/core/engine/audits/templates/template-path-refs.test.ts`: verify active source references and qualified area-map reads.
  - **UPDATE:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: rename the map's registry and adopted-copy entry in the same task as its source.
  - **UPDATE:** `.bkit/core/engine/install/project-docs.test.ts`: update the existing capabilities starter completion assertion to require the canonical map.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** The three named tests and affected adopted-copy assertions pass in this task. The canonical map and starter preserve responsibilities and meaningful anchors. Active source links resolve to areas. Current-checkout links in historical Markdown resolve after bounded path migration, and revision-pinned citations retain their original targets.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/template-path-refs.test.ts` `active responsibility map references resolve to the canonical area map` fails on an active source directs an agent to the retired map.
    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `every template has an entry, and every entry is a template` fails on the registry expects the canonical area source while the inventory still contains the old map. This takes over Task 2's registry assertion for the map rename.
    - `.bkit/core/engine/install/project-docs.test.ts` `capabilities starter has the Generated document opener, Fill these first, register row and completion checks` fails on its completion checks still point to the old responsibility-map path.

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Point map advisories and documentation tips at the canonical file
  - **READ:** `docs/testing.md`: preserve advisory severity and exercise fixture state.
  - **UPDATE:** `.bkit/core/engine/checks/after/tools.ts`: inspect the canonical area path for responsibility-map completeness.
  - **UPDATE:** `.bkit/core/engine/checks/after/tools.test.ts`: exercise missing, starter and populated canonical maps.
  - **UPDATE:** `.bkit/core/engine/checks/tips/catalogue.test.ts`: update the canonical area map in existing tip fixtures.
  - **DEPENDS ON:** 5
  - **DONE WHEN:** The three named tests pass. The map detector accepts a populated canonical map, reports missing/starter content at advisory severity and supplies the corresponding project-documentation tip.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/tools.test.ts` `reports the canonical area map when missing or unpopulated` fails on the detector inspects the old path or treats starter text as complete.
    - `.bkit/core/engine/checks/after/tools.test.ts` `recognises a populated canonical area map` fails on a populated area map still produces a missing-map advisory.
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `project documentation tip follows canonical area map state` fails on the tip evaluates an obsolete component-map fixture.

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Migrate local area maps safely and preserve links
  - **READ:** `docs/architecture.md`: keep area migration in the project-document owner.
  - **READ:** `docs/security.md`: reject unsafe filesystem paths.
  - **READ:** `docs/observability.md`: distinguish completed, conflicted and partial operations.
  - **READ:** `docs/testing.md`: exercise real filesystem states and failure recovery.
  - **UPDATE:** `.bkit/core/engine/install/project-docs.ts`: implement the separate universal map migration, validated write set, preserved anchors and links, index row, dry run, conflicts and safe repeated execution.
  - **UPDATE:** `.bkit/core/engine/install/modules/core.ts`: call the map operation on install regardless of tracker configuration.
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.ts`: call the same operation on upgrade before reporting completed migration.
  - **UPDATE:** `.bkit/core/engine/install/template-copies.ts`: recognize the canonical adopted area starter in update notices.
  - **UPDATE:** `.bkit/core/engine/install/project-docs.test.ts`: verify each old/new combination, safety and recovery.
  - **UPDATE:** `docs/migrations.md`: register the explicitly requested migration and its supported source states.
  - **UPDATE:** `docs/architecture.md`: describe canonical map creation and preservation alongside optional project documents.
  - **UPDATE:** `docs/setup.md`: explain exact conflict recovery and rerun behavior.
  - **DEPENDS ON:** 5
  - **DONE WHEN:** The eight named tests pass. Completed migration leaves one canonical project-owned map, preserved authored content and resolving meaningful links. Conflicting or unsafe inputs remain recoverable with a precise report and no claim of completion.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/project-docs.test.ts` `migrates an old-only map preserving authored text and meaningful anchors` fails on old-only content is lost or the canonical destination is absent.
    - `.bkit/core/engine/install/project-docs.test.ts` `preserves a new-only map and creates the canonical starter when neither exists` fails on existing canonical text is overwritten or fresh installation has no map.
    - `.bkit/core/engine/install/project-docs.test.ts` `deduplicates identical maps and reconciles compatible unique sections` fails on compatible both-map inputs lose unique content or remain competing maps.
    - `.bkit/core/engine/install/project-docs.test.ts` `keeps conflicting boundaries and anchor collisions for owner resolution` fails on one conflicting definition is silently dropped or the old source is retired.
    - `.bkit/core/engine/install/project-docs.test.ts` `updates in-tree map links and registers one canonical index row` fails on local relative/current-revision repository links or meaningful fragments break, a revision-pinned citation changes, or the index gains duplicate map rows.
    - `.bkit/core/engine/install/project-docs.test.ts` `area migration dry run and completed rerun write nothing` fails on a preview or repeated migration changes repository bytes.
    - `.bkit/core/engine/install/project-docs.test.ts` `rejects symlink escape unreadable and concurrently changed migration inputs` fails on an unsafe or changed input is overwritten.
    - `.bkit/core/engine/install/project-docs.test.ts` `retains recoverable originals after a partial write failure` fails on interruption after destination creation, after an inbound-link update or before old-path deletion loses readable originals or prevents a normal CLI rerun from converging.

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Exercise real install and upgrade preservation scenarios
  - **READ:** `docs/testing.md`: use real temporary consumer filesystems and customised shapes.
  - **READ:** `docs/security.md`: prevent remote writes in installation fixtures.
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: spawn install/upgrade for old-only, new-only, both-map and fresh states across tracker none/connected configurations.
  - **UPDATE:** `.bkit/core/engine/install/template-copies.integration.test.ts`: preserve adopted forms while reporting renamed sources and canonical area copies.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: keep generated fixture references aligned with the canonical area path.
  - **DEPENDS ON:** 2, 3, 4, 6, 7
  - **DONE WHEN:** The five named tests pass against real filesystem state. Repeat installs/upgrades preserve custom guide pointers, local form fields, map evidence and index rows and make zero remote adoption writes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `install and upgrade converge old new both and fresh map shapes` fails on a normal CLI entry point skips required migration or loses map content.
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `area migration runs with no tracker and with adoption declined` fails on tracker configuration disables canonical map migration.
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `customised local guides forms and project rules survive upgrade` fails on upgrading replaces a team's local adoption choices.
    - `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `resolved migration repeats with identical repository bytes` fails on repeated upgrade duplicates map or index content.
    - `.bkit/core/engine/install/template-copies.integration.test.ts` `renamed form sources leave adopted chooser copies owner-controlled` fails on template sync silently rewrites adopted forms.

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Follow the local guide during audits and keep host rendering aligned
  - **READ:** `docs/security.md`: keep local guide text as evidence within existing authority.
  - **READ:** `docs/testing.md`: verify rendered instructions and positive/negative adoption cases.
  - **UPDATE:** `.bkit/core/.agents/rules.md`: define how a local guide governs adopted roles and standing exceptions.
  - **UPDATE:** `.bkit/core/prompts/bkit-audit-generate.md`: follow the single project-owned pointer, resolve the standing template parent and keep adopted findings under delivery ownership with ordinary audit/report references.
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: reconcile the drafting and audit-parent tables with adopted and non-adopted cases.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: align phase handoffs, role exemptions, blockers and guide-selected filing.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: update the audit prompt scope and index.
  - **UPDATE:** `.bkit/instructions.md`: change owning clauses and local entries, then review the instruction tool's dry report before synchronization.
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: verify adoption signal and audit ownership contracts.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/catalog-parity.test.ts`: assert the supported host/tracker render matrix using existing transforms.
  - **DEPENDS ON:** 1, 7, 8
  - **DONE WHEN:** The five named tests pass. Adopted instructions use delivery parents and durable discovery links. Missing-pointer instructions retain existing audit behavior. All five host transforms and github/linear/jira/none renderings preserve those conditions.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `project-owned guide pointer is the only adoption signal` fails on an extra flag or managed-block example activates adoption.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `adopted audit findings have delivery parents and durable audit references` fails on a finding must be owned by the audit or loses its report link.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `missing guide pointer retains existing audit filing behaviour` fails on an unadopted installation is forced into the new hierarchy.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `standing audit lookup includes adopted templates awaiting first run` fails on a selected template has no reusable audit-parent lookup.
    - `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` `all host and tracker renders preserve guide adoption conditions` fails on a transformed prompt drops or broadens the adoption condition.

<!-- bkit:task 9 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Provider checks and released acceptance

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Apply six-role ranking and readiness rules in tracker reviews
  - **READ:** `docs/testing.md`: verify substantive role and evidence decisions.
  - **READ:** `.bkit/core/.bkit/trackers.md`: follow local guide priority and field conventions.
  - **UPDATE:** `.bkit/core/prompts/bkit-utility-update-tracker.md`: consult the guide, preserve limited mutation authority, handle standing roles and leaf-only estimates, use feature-wide completion evidence and preserve later active phases.
  - **UPDATE:** `.bkit/core/docs/templates/bkit-audit-issues.md`: align ranking, size, parent/milestone checks, closure judgments and guide discovery.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: keep tracker-review and audit scopes indexed.
  - **UPDATE:** `.bkit/instructions.md`: synchronize changed role and phase clauses and local coverage.
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: cover role, phase and utility-scope decisions.
  - **DEPENDS ON:** 9
  - **DONE WHEN:** The four named tests pass. Audits and tracker review use one local guide, estimate only Tasks/Bugs and distinguish feature-wide from child-only evidence while retaining the utility's existing write limits.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `standing area audit manage and guide records have readiness exemptions` fails on standing records require executable routing labels.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `only Task and Bug roles receive executable size estimates` fails on an area audit management thread or feature receives a leaf estimate.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `feature phase selection preserves later phases and child-only evidence` fails on a child artifact changes the whole feature or a completed plan downgrades a later phase.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `guide consultation preserves tracker utility mutation limits` fails on the guide implicitly authorizes utility issue creation closure or parent removal.

<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** Verify the provider walkthroughs and current adapter contracts
  - **READ:** `docs/security.md`: preserve provider permission and comment boundaries.
  - **READ:** `docs/testing.md`: keep offline transport fixtures separate from live evidence.
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: provide one complete Linear and one Jira filing-to-closure walkthrough starting without installed filing templates. Verify all 25 baseline links and record intentional released differences. Keep shared actions first and provider-specific fields/fallbacks beside them.
  - **READ:** `.bkit/core/engine/commands/workflow/issues.ts`: preserve `blockedByVerb`'s successful emission of the open count and the build workflow's separate refusal route.
  - **READ:** `.bkit/core/engine/commands/workflow/tracker.test.ts`: record the current passing Linear/Jira blocker, state and exact-fallback tests before changes.
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: add the four missing walkthrough contract checks named below against the complete copied guide and installed commands.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tracker.test.ts`: add a new runtime assertion only for a specifically demonstrated required mapping gap, then record it failing before changing its owner. Preserve the existing passing adapter checks.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tracker.integration.test.ts`: retain real CLI fixtures for dependency direction, emitted open counts, build refusal, phase transitions and supplied fallback bytes. Add a discriminating fixture only for a demonstrated required gap.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tracker.ts`: close only a demonstrated required mapping gap after its named failing test, reusing existing adapter functions. If the mappings already satisfy the walkthrough, retain the runtime source.
  - **DEPENDS ON:** 1, 2, 9, 10
  - **DONE WHEN:** The four new content-contract tests pass and existing Unit/Integration adapter preservation checks pass with their baseline recorded. Both walkthroughs cover the same feature, blocked child and audit finding through closure, with hierarchy limits, field names, status automation and supported fallbacks verified against official provider documentation and existing adapter behavior. The real CLI emits an open count and the workflow refuses build while it is positive. Any runtime correction has a specific failing test followed by passing boundary evidence.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `Linear walkthrough uses the required blocker direction and workflow states` fails on the new self-contained walkthrough is absent or omits its native parent, project/milestone, blocker and active/review/closure mappings.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `Jira walkthrough preserves hierarchy limits fields and workflow states` fails on the new self-contained walkthrough is absent or omits its permitted parent/type fallback, release field, dependency direction or transition mapping.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `provider walkthrough CLI rejects build while a prerequisite is open` fails on the copied guide omits the installed command's successful open-count result or the workflow refusal while that count is positive.
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker fallback preserves supplied Markdown and machine markers` fails on the copied guide lacks exit-80/tracker.done fallback instructions, byte-for-byte payload handling or the literal generated/context-cut markers.

<!-- bkit:task 11 end -->

Task 11 also reruns the existing Linear blocker/state, Jira field/state and exact fallback tests as preservation checks. Keep credential isolation, Jira response-envelope validation and Linear creation-order safeguards. For a timing failure in the existing comment-budget test, record its named failure separately from mapping evidence. When the build requires a red for an already-green preservation case, use its explicit owner-confirmed exception route and retain the check. The plan grants no test exception. Record a newly discovered runtime gap as a specific test and implementation owner before editing that source.

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** Build the package and verify the installed footprint
  - **READ:** `docs/testing.md`: follow consumer-runtime parity and packed-consumer shapes.
  - **READ:** `docs/deployments.md`: keep generated output and release boundaries consistent.
  - **UPDATE:** `.bkit/core/engine/commands/install/install.integration.test.ts`: add built-CLI footprint and reinstall cases for the canonical area map, guide and starter forms.
  - **UPDATE:** `docs/testing.md`: document the new fixture cases and manual external acceptance evidence.
  - **UPDATE:** `CHANGELOG.md`: add the feature and explicit upgrade notes under Unreleased.
  - **DEPENDS ON:** 2, 3, 4, 5, 6, 7, 8, 9, 10, 11
  - **DONE WHEN:** The three named integration tests pass. After pnpm build, the built CLI installs and upgrades a fresh scratch consumer from packed package inputs. Inspection confirms canonical paths, source payload, expected forms, project ownership and host/tracker mirrors. Instruction checks and bkit check pass after one final source-to-mirror upgrade.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/install.integration.test.ts` `built package installs the guide canonical map and three renamed form starters` fails on the packed runtime omits required payload or retains duplicate starter filenames.
    - `.bkit/core/engine/commands/install/install.integration.test.ts` `built package upgrade preserves customised maps and form copies` fails on the built entry point differs from source tests or loses custom content.
    - `.bkit/core/engine/commands/install/install.integration.test.ts` `built package reinstall preserves host tracker and guide choices` fails on reinstall rewrites project choices or duplicates the canonical map.

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** Prepare and carry out the released-version acceptance handoff
  - **READ:** `docs/deployments.md`: use the existing owner-controlled publication process.
  - **READ:** `docs/security.md`: obtain approval of the concrete live change list.
  - **READ:** `.github/ISSUE_TEMPLATE/bkit-idea.yml`: include the existing adopted Feature predecessor in the post-release preview.
  - **READ:** `.github/ISSUE_TEMPLATE/bkit-change.yml`: include the existing adopted Task predecessor in the post-release preview.
  - **READ:** `.github/ISSUE_TEMPLATE/bkit-bug.yml`: preserve its existing local adaptations in the preview.
  - **UPDATE:** `docs/deployments.md`: record the exact staged acceptance procedure below, where results are recorded, and the rule that this feature stays open until live acceptance.
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: include the empty/partial/customised approval comparisons, record preservation, duplicate checks, saved-state report and rerun verification in the copied guide.
  - **DEPENDS ON:** 12
  - **DONE WHEN:** The release procedure contains every staged step below. The feature issue carries a dated release-acceptance record with state PENDING, required checks, release owner and links to the existing guide and this procedure. After publication, the released-version install and explicitly approved live refresh/rerun record the exact installed version, saved-state evidence and approved/applied counts on the guide issue. The feature's acceptance record changes to COMPLETE only when every required check has evidence and remaining required gaps are zero, then the owner can close the feature. The preparation handoff retains PENDING until that live evidence exists.
  - **TEST FIRST:** n/a — documentation preparation and manual @live (golden) acceptance after publication.

<!-- bkit:task 13 end -->

<!-- bkit:group 3 end -->

### Released acceptance procedure

1. Before publication, record release acceptance as PENDING in a dated comment on the feature issue, with the release owner, check list and guide/procedure links. Verify the copyable body against every outcome-1 content row and all nine baseline top-level sections. Parse the four examples, review all 25 official links and record intentional differences. Render the approved diagram at narrow and wide widths and check its text hierarchy. Complete the packed install/upgrade checks and provider walkthroughs.
2. Follow the existing release process with the required owner authorization. Record the exact published package version. Installing an unreleased worktree build supplies pre-release evidence.
3. Reinstall the released version in bkit and inspect its actual on-disk footprint. Read the existing [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080) and inventory the current tracker and adopted files.
4. Show the owner the full refresh and rerun proposal in the conversation, including counts, every affected key/title, every file, all current/proposed values and reasons. Include closing the guide if approved, preserving its history/local choices, migrating bkit's forms and any changes to descriptions, area links or findings. Wait for explicit approval.
5. Exercise pending, declined and revised proposals on empty and partially organized scenarios and prove zero repository/tracker adoption writes. Apply an explicitly approved revised list. An unexpected addition returns for a new approval.
6. Follow the refreshed local guide by pointing the agent to that issue alone. File, route and close the approved scenario with a feature, blocked child and audit finding. Reread provider records for parents, blocker direction, native types/labels, delivery milestones, audit/report links, phase/status handoffs and acceptance.
7. Migrate the approved adopted forms, preserving local fields and removing superseded chooser entries. Deliver that approved repository change to the default branch through its required approval process. Verify Issues → New issue shows Feature, Task and Bug once each, working guide links, and saved native type/role labels.
8. Verify all area issue/document links and anchors both ways, one standing parent per selected audit template including those awaiting a run, and its management lookup. Include preserved open and closed findings.
9. Reread milestone/release and label descriptions, project rules, triage instructions and forms. They must identify the same guide and preserve local objectives. Rerun with identical inputs and prove zero changes, zero writes and zero duplicate records or chooser entries.
10. Post the installed version, live GitHub results, approved/applied counts, moved open/closed findings, remaining permission/migration gaps and evidence links on the existing guide issue. Keep the feature's release-acceptance record PENDING while any required check lacks evidence or any required gap remains. Once the released-version rerun meets every acceptance check, post COMPLETE on the feature issue with the guide evidence link and installed version. The owner can then close it.

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** Every new path traces to its rename in Reuse Inventory.
- [ ] **Extensions landed:** The existing owner implements each extension.
- [ ] **No gate weakened:** Required checks retain their strength.
- [ ] **Red before code:** Each Unit and Integration test has the required red evidence or an owner-confirmed exception.
- [ ] **Tests unchanged:** Planned assertions retain their recorded behavior.
- [ ] **Unproven tests:** The build reports every missing red for the owner's decision.
- [ ] **Gate 2 — Verified:** The code checks are complete.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** Every row maps to its named task.
- [ ] **Sweep existing tests:** Fix affected callers and fixtures in their owning tasks.
- [ ] **Sweep new tests:** Each named test exists and passes.
- [ ] **Verify observability:** Migration conflicts and partial effects remain visible.
- [ ] **Update documentation:** Each documentation row matches the final behavior.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** Every applicable Documentation Updates row is complete.
- [ ] **Docs index accurate:** The canonical map has one project-owned index entry.
- [ ] **Gate 3 — Verified:** The documentation checks are complete.


## Verification Plan

### Automated Tests

- [ ] **Targeted Unit tests:** Run the exact files named by each task through `pnpm bkit:test:file <path>` after their required red evidence. Verify parsed guide/form/example contracts, map safety and role/evidence rules.
- [ ] **Targeted Integration tests:** Run the named install, upgrade, template-copy and tracker CLI files against their real local fixture boundaries.
- [ ] **Source synchronization:** Review `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, apply expected synchronization, then verify `instructions.test.ts` and the affected coverage/source checks.
- [ ] **Build Configuration:** Keep test files outside production output according to the current TypeScript configurations. Run `pnpm build` and include generated `dist/` in the implementation.
- [ ] **Packed consumer:** Invoke the built CLI from packed inputs in a fresh scratch consumer. Inspect actual files, links, index, canonical map, guide and renamed starters.
- [ ] **Rendered mirrors:** Run `pnpm tsx .bkit/core/engine/cli.ts upgrade` once after the source edits and confirm `bkit check`.
- [ ] **Declared local gates:** The workflow runs the repository's selected `bkit:gate:*` scripts. The complete configured tier is `bkit:gate:static-unit-integration`. Ordinary development invokes only affected named tests and changed-file static checks.
- [ ] **Existing suites:** Update affected detector, tip, instruction, dogfood and path-reference tests in the task changing their contract. Record existing green adapter/preservation baselines and use the build's owner-confirmed exception route if their red is required. A new behavior case fails on its missing contract before code. No database replay applies.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** Every applicable automated check has execution evidence.

### Manual Verification

> [!CAUTION]
> These boxes are advisory to code delivery. The issue's released-version acceptance remains a required condition for feature closure.

- [ ] Compare the complete guide with every required content row, all nine sections, four examples and 25 source links. Record intentional differences.
- [ ] Render the exact hierarchy at narrow and wide widths and read the alternative text hierarchy.
- [ ] Review both documented Linear/Jira walkthroughs from a workspace with no preinstalled templates. Check each mapping against official provider documentation and adapter evidence.
- [ ] Execute Task 13's released acceptance procedure after publication and explicit approval of the concrete change list.
- [ ] Confirm the default-branch chooser, native types/labels, guide pointers, descriptions and two-way area links.
- [ ] Compare approved and saved changes and prove a repeat guide run makes zero changes and zero writes.
- [ ] Record version and evidence on the existing guide issue. Keep the feature open until these acceptance requirements pass.


