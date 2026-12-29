<!-- bkit:anchor
baseSha: 525787f01a66df5a400b5929a0850e3175eff1bc
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.2.0
-->

Verdict: PASS

<!-- verdict:end -->

# Necessity and simplicity across design and review Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

Carry the 9 December issue and the [25 November owner decision](https://github.com/cbartens/bkit/issues/885#issuecomment-7154617094) through the existing authoring and review paths. One canonical rule supplies the approved question. Each phase either carries an earlier answer forward or evaluates the missing choice at its existing owner approval point, so the smallest-fix evaluation is neither repeated nor omitted.

The owner decided seven touchpoints. This plan implements rows 1–5 and 7; row 6 is the manager handoff owned by #1073 and linked to #260. The nine recorded cases (#860, #849, #901, #891, #842 gap D, #1023, #808, #1024 and #947) are evidence, with the justified-complexity controls retained as context. They are not nine implementation targets or a new trial. No design or prerequisite workstream is required.

**Related Issues:**

- #885 — Necessity and simplicity across design and review (open) — https://github.com/cbartens/bkit/issues/885
- #1073 — `/bkit-manage` with PR landing (open) — https://github.com/cbartens/bkit/issues/1073
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage (open) — https://github.com/cbartens/bkit/issues/260
- #445 — Review and adopt Ponytail patterns (closed) — https://github.com/cbartens/bkit/issues/445
- #540 — Review and adopt spec-kit patterns (open) — https://github.com/cbartens/bkit/issues/540
- #548 — Review and adopt mattpocock/skills patterns (open) — https://github.com/cbartens/bkit/issues/548
- #868 — Review and adopt Karpathy Skills patterns (open) — https://github.com/cbartens/bkit/issues/868
- #43 — Feature: Behavioural regression evaluation and measurement (open) — https://github.com/cbartens/bkit/issues/43
- #840 — Ship deferred sweep: keep, slim, or drop after build verify? (open) — https://github.com/cbartens/bkit/issues/840
- #883 — Validate findings and make review converge (open) — https://github.com/cbartens/bkit/issues/883
- #1082 — Area: Workflow reviews, gates and checks (open) — https://github.com/cbartens/bkit/issues/1082
- #754 — Area: Workflow analysis, stats and harvest (open) — https://github.com/cbartens/bkit/issues/754
- #843 — Friction triage (open) — https://github.com/cbartens/bkit/issues/843
- #860 — Move deterministic bookkeeping and safe recovery into the engine (closed) — https://github.com/cbartens/bkit/issues/860
- #849 — Keep local dev synchronized after workflow close (open) — https://github.com/cbartens/bkit/issues/849
- #901 — Challenge merge breaks plans whose test matrix isn't 4 columns (closed) — https://github.com/cbartens/bkit/issues/901
- #891 — Build: gate stuck on tests already red on dev, owner accept ignored (closed) — https://github.com/cbartens/bkit/issues/891
- #842 — Ship fails when the local feature branch differs from GitHub's (closed) — https://github.com/cbartens/bkit/issues/842
- #889 — Build: a holistic verify FAIL aborts the run instead of fixing it (closed) — https://github.com/cbartens/bkit/issues/889
- #900 — Build: summary says FAIL after Fix now moved a group's gaps elsewhere (closed) — https://github.com/cbartens/bkit/issues/900
- #1023 — Docs index: stop marking workflows.md and prompts.md always-read (closed) — https://github.com/cbartens/bkit/issues/1023
- #808 — Treat an empty related-issues search as inconclusive (closed) — https://github.com/cbartens/bkit/issues/808
- #1024 — Ledger query: filter the knowledge ledger, do not print it all (closed) — https://github.com/cbartens/bkit/issues/1024
- #947 — After compaction, agents skip re-reading the rules file (closed) — https://github.com/cbartens/bkit/issues/947
- #1080 — How to organise work in the tracker (open) — https://github.com/cbartens/bkit/issues/1080

## 👤 ⚠️ Acceptance Scenario

### Narrative

Ask “What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?” when writing or reviewing work. Judge the number of moving parts in the finished system and present the trade-offs to the owner for a decision. [Owner’s scope decision, 25 November](https://github.com/cbartens/bkit/issues/885#issuecomment-7154617094)

### Success Criteria

- [ ] One rule in `.agents/rules.md` § Basic Principles owns the question. The issue-shape guide, issue forms and issue audit call for a “Smallest fix” line and a line distinguishing a problem seen on a real run from one found by reading code. When a plan comes directly from an issue, `@bkit-build-plan-convert` carries the smallest fix into the plan.
- [ ] In the existing design Grill, a smaller fix becomes the first question for the owner to choose between it and the issue as written. In design review, `@bkit-design-review-1` raises a caveat for a part that serves no success criterion or guards a case nobody has seen.
- [ ] Both build challengers rate a finding `LOW` when no real path produces its input today. The existing handling of `LOW` findings applies.
- [ ] For a plan without a design, the first entry in `Alternative Approaches & Recommendations` names the smallest approach, what it leaves out, what it gives up and whether the plan takes it. If the plan goes larger without a prior owner decision, `@bkit-plan-generate` puts the choice in `Open Questions & Assumptions`. If `@bkit-plan-review-1` finds a smaller alternative that meets every success criterion, it raises a finding. A plan with a design follows and cites that design.

### Process Sketch

- **WHEN** an author records the issue → **THEN** its smallest fix and real-run or code-reading evidence travel together.
- **WHEN** the existing design interview finds a smaller fix → **THEN** that choice leads the owner's existing question batch.
- **WHEN** a design contains an unsupported part → **THEN** the existing first design reviewer raises a caveat.
- **WHEN** an issue reaches planning without a design → **THEN** the first alternatives entry records the smallest approach, omissions, trade-offs and adoption, and an undecided larger choice reaches the existing owner confirmation.
- **WHEN** a build challenger finds an input no real path produces today → **THEN** the finding is `LOW` and follows existing handling.
- **WHEN** an owner has already decided or a design exists → **THEN** the next phase cites and carries that answer instead of reopening it.
- **WHEN** the manager needs the same choice → **THEN** the issue's smallest-fix evidence is the handoff to the separately owned manager work.

### Concrete Example

**Setup:** An owner brings an issue to bkit. Its author has recorded the observed problem, the smallest fix and its trade-offs; the nine existing cases illustrate the kinds of unnecessary additions this question catches.

**Steps:**

1. The author fills the issue's “Smallest fix” and evidence lines → the next workflow receives the candidate and whether the problem was observed or inferred.
2. The owner runs design → a smaller fix, when present and undecided, is the first choice in the existing interview; the first design reviewer checks unsupported parts.
3. The owner runs plan with that design, or directly from the issue → the plan cites the design's decision, or records its smallest approach and asks about an undecided larger choice in the existing open questions.
4. The approved plan reaches build → both challengers classify a finding whose input has no current real path as `LOW`, using the existing handling.

**Outcome:** The owner sees the necessary choice and trade-offs once at the appropriate existing approval point. Later phases preserve the answer and required behavior, tests, safeguards and observability.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Smallest means the fewest moving parts once it is built, not the fewest lines changed. | Preserve “End-state over diff-size” and “Completeness over shortcuts” when judging an alternative. |
| Suggest, never decide. | Present an undecided smaller fix to the owner at the existing approval point; no agent cuts scope by itself. |
| A design or prior owner answer already decided the approach. | Carry and cite the decision; do not repeat the evaluation as a new owner question. |
| A plan has no design and its issue lacks the new fields. | Evaluate the smallest approach in the existing alternatives section; put an undecided larger choice in existing open questions. |
| A plan is written straight into an issue. | Conversion preserves its smallest-fix and evidence information without creating a parallel approval stage. |
| A design part serves no success criterion, or guards a case nobody has seen. | The first design reviewer raises the approved caveat; it does not delete the part automatically. |
| A finding's input has no current real path. | Both challengers rate it `LOW`; existing handling applies. |
| A problem was found by reading code, but a real current sequence produces it. | Record that distinction and assess the real sequence; code-reading discovery alone does not require a `LOW` rating. |
| The manager needs to present a smaller fix. | Preserve the issue evidence for the separate manager issue; this plan adds no manager implementation. |
| A smaller fix drops required behavior, tests, safeguards or observability. | Reject it as an approach that fails the approved outcomes. |

### Derived Test Matrix

Authored instructions use the `Static` tier from `docs/testing.md`. The named executable checks validate registration, and labelled carriers; each owning task also records a source-inspection result for its prose-only outcomes. Registry parity does not prove those outcomes or model judgment. Task 2 owns a Unit test of the six YAML form payloads. Existing installer checks use `Integration` because they reach the real temporary-consumer filesystem. No model trial or external boundary is introduced.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The approved question has one rule home, and the instruction registry distributes the required rule without divergent copies. | Static | `.bkit/core/engine/tools/instructions-sources.test.ts`, `.bkit/core/engine/tools/instructions-coverage.test.ts` | 1 |
| Each of the three shipped and three adopted forms exposes both Smallest fix and a field distinguishing a real-run observation from a code-reading finding. Existing headings, required fields and references remain intact. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 2 |
| A direct issue-to-plan conversion preserves smallest-fix evidence and the existing plan output contract; registry checks validate its registered carriers, and source inspection traces the two fields from the issue-shape guide and audit through new-plan and refresh routes. | Static | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 2 |
| The existing design Grill asks an undecided smaller-fix choice first and preserves an existing owner decision; registry checks validate its registered instructions, and source inspection covers the interview routes. | Static | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 3 |
| The first design reviewer raises a caveat for a part without a success criterion or an unseen guarded case; registry checks validate its registered carriers, and source inspection covers the caveat and verdict contract. | Static | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 3 |
| A plan with no design records the smallest approach first, including omissions, trade-offs and adoption; an undecided larger choice uses existing open questions. Registry checks validate the instructions, and source inspection covers the template and generator. | Static | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 4 |
| A plan reviewer raises a finding for a smaller alternative meeting every success criterion, while a designed plan follows and cites the design; registry checks validate its carriers, and source inspection covers both outcomes. | Static | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 4 |
| Both challengers rate an input with no current real path LOW, while a code-reading finding with a real path retains the applicable severity; registry checks validate the shared contract, and source inspection covers classification and existing LOW routing. | Static | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 5 |
| All changed contracts retain required behavior, tests, safeguards, observability, existing approval points and the separate manager ownership; registry checks validate coverage, and the owning task records the cross-source inspection. | Static | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 5 |
| A real temporary consumer retains its owned form copies and receives current managed payload files; installed rule, workflow, prompt and template text matches the selected source contracts. | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts`, `.bkit/core/engine/install/modules/core.integration.test.ts` | 5 |
| every smallest-change CRITICAL line routes the choice to an owner question | Unit | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 6 |
| a smallest-change review caveat reaches the owner as a question, never as an applied edit | Unit | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 7 |
| the Grill's smaller-change question defaults to the issue as written | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 8 |
| the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 9 |
| bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause | Unit | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 10 |
| bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause | Unit | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 11 |
| the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 12 |
| the Grill records an unanswered question with its Default if unanswered | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 13 |
| the smaller-alternative checks skip every plan that has a source design | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 14 |
| every smallest-change CRITICAL line exempts a safeguard, test or observability part | Unit | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 15 |
| the plan reviewer's smaller-alternative question defaults to the plan as written | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 15 |
| every smallest-change owner question defaults to the work as written | Unit | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 16 |
| the converter takes a smallest fix only by owner choice and never one that leaves out a safeguard | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 17 |
| the plan generator's smallest-alternative question keeps safeguards and defaults to the plan as written | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 17 |
| the challenger LOW clause counts a shipped entry point as a real path | Unit | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 18 |
| --from-grill refuses an assumed answer that only repeats the default's option letter | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 19 |
| the Grill's smaller-change question never offers a cut of a safeguard, test or observability part | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 20 |
| every smallest-change line that offers a smaller option keeps safeguards, tests and observability | Unit | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 20 |
| the challenger LOW clause keeps a finding with no input at its severity | Unit | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 21 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what done looks like.

## 👤 ⚠️ Breaking Changes & Naming Review

No API, CLI, database, runtime record, file rename or approval-stage break is proposed. `Smallest fix` is the owner-approved intake label. The accompanying evidence line distinguishes a real-run observation from a code-reading discovery; both fields remain agent-read text rather than engine markers. `Smallest change` is the proposed labelled rule heading under Basic Principles, carrying the exact approved question.

Keep both form sets under their existing names. Old issues without the fields remain valid inputs; a no-design plan supplies the evaluation when it has not already been decided. Existing Narrative, Success Criteria, task blocks, finding meta fields, verdicts and machine-read tracker lines retain their contracts.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

## 👤 ⚠️ Open Questions & Assumptions

None. The 25 November owner decision settles the question, placement, evidence and exclusions, and the 9 December body carries those decisions forward. The plan requires the existing human confirmations below; it adds no approval stage and assumes no permission to implement the separately owned manager work.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Approach | What it leaves out | What it gives up | Recommendation |
| --- | --- | --- | --- |
| Smallest approach: extend the existing rule, intake fields, interview, conversion, reviews and alternatives section at the owner-selected touchpoints. | A new trial, new reviewer, manager implementation, synthesis changes, code-writer changes and extra reuse checks. | Automated proof of model judgment and a newly measured effectiveness claim. The nine cases provide the accepted evidence. | Take it. This is the 25 November owner-selected approach; the 9 December issue confirms it. No larger approach needs a new decision. |
| Copy a new necessity paragraph into every phase or add a reviewer. | Central ownership and the existing review split. | More independently maintained instructions and another review handoff. | Rejected by the owner. Use one rule and the existing carriers. |
| Build all seven touchpoints in this issue or run a trial first. | The separate ownership of the manager work and the direct implementation decision. | A larger dependency chain and a new measurement programme. | Rejected by the owner. Row 6 remains the handoff to #1073; #43 owns broader evaluation work. |

The manager's 9 December interpretation of row 2 updates both the shipped starters and the repository's adopted forms under their existing names. This is an application of the existing owner direction, not a new human approval. Form renaming and broader adoption alignment remain separate candidates.

## Out of Scope

The source has no separate Out of Scope heading. The following sentences are copied from its Scope and evidence section; the 25 November decision supplies the same boundaries.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Row 6 belongs to the manager’s opening round and pre-landing review, where the manager puts a smaller fix in the owner’s question batch. | Exempt — the owner assigned its implementation separately; rows 1–5 and 7 can deliver their outcomes without it. | #1073, cross-linked to #260. Deferral key `885-oos-manager-row-six`. |
| The proposed measured trial, new reviewer, withdrawn synthesis edits, changes to code-writing agents and additional reuse checks are outside this issue. | Exempt — the owner chose the existing nine cases as evidence and existing review/authoring roles. | Measurement in #43; withdrawn synthesis in #445; any new reviewer, writer change or reuse expansion needs separate owner scope. Deferral key `885-oos-trial-reviewer-synthesis-writers-reuse`. |
| Line-count targets, automatic deletion, weaker gates and blanket bans on abstractions remain outside scope. | Exempt — these change the owner's chosen quality constraints rather than deliver the approved question and handoffs. | Separate owner proposal if ever requested; preserve required behavior, tests, safeguards and observability here. Deferral key `885-oos-line-targets-deletion-gates-abstractions`. |

No required work is parked. The manager handoff is documented here and in the intake contract; this plan does not implement the manager's workflow.

## Suggested Scope Expansion

These are candidates only. They add no runbook task or prerequisite, and the existing issue reference does not import the issue's content into this plan.

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Manager opening and pre-landing question batch | #1073, #260 | Consumes the smallest-fix and evidence fields | Keep with the separately owned row 6 implementation. |
| Shared finding format, validation and review convergence | #883; `docs/deferrals.jsonl` key `1177-oos-883-part-a-shared-finding-format` | Existing design, plan and build review roles | Keep on #883; this plan changes only the approved caveat and real-path classification. |
| Broader simplicity and scope principles | #868 | Rule wording and interpretation | Keep separate; use the one already approved question here. |
| Further design-interview patterns | #540, #548 | Existing Grill | Keep separate; this plan adds the decided first question without redesigning the interview. |
| Behavioral evaluation infrastructure | #43 | Evidence for agent behavior | Keep separate; the owner excluded a new trial from this issue. |
| Ship deferred sweep redesign | #840 | Handling work after reviews | Keep separate; existing LOW handling remains in use. |
| Audit engine-versus-agent work in design reviews | `docs/deferrals.jsonl` key `701-design-workflow-reviewer-audit` | Design-review prompts | Keep deferred; it is a broader audit than this approved caveat. |
| Source-rule wording retirement during sync | `docs/failures.jsonl` key `instructions-sync-retires-current-wording-and-duplicates` | Existing instruction sync tool | Keep as existing tool work; inspect this plan's sync diff and report a concrete blocking occurrence instead of rewriting the tool. |
| Instruction-scan timeouts under concurrent load | `docs/failures.jsonl` keys `.bkit/core/engine/tools/instructions.test.ts sync has nothing left to rewrite`, `.bkit/core/engine/tools/instructions.test.ts has no findings` | Existing verification | Keep separate; preserve timeout and gate policy and report any observed failure. |
| Broader plan issue-field handling defects | `docs/deferrals.jsonl` keys `1178-plans-carry-issue-challenge-low-bkit-core-workflows-bkit-plan-md-409`, `1178-plans-carry-issue-challenge-low-bkit-instructions-md-4140` | Issue-to-plan inputs | Keep deferred; this plan preserves the new fields through the existing conversion contract. |
| Adopt the newer Feature/Task filenames and align the filing guide and chooser | #1080 and closed #1079 in `plan-related-issues.md`; `.bkit/core/.bkit/templates.md` § Issue forms; existing adopted `bkit-idea.yml` and `bkit-change.yml` | The same forms receiving the new fields | Keep separate under the manager's bounded interpretation; retain current names and add only the two approved fields in this plan. |

## Security & Privacy

- [x] **User Input:** New fields are tracker text read under the existing untrusted-content contract. They do not grant permission, change parser schemas or let an agent weaken approved scope or safeguards.
- [x] **PII:** Evidence links and recorded examples use public repository references. Added tracked extracts must omit consumer identifiers and personal checkout paths, following `docs/security.md` § Public repo content and PII.

The remaining template rows are not applicable: no new API route, database field, role-gated mutation, redirect, webhook, secret or environment variable. The challenger change preserves current security controls and the existing threat model. A code-reading discovery can have a real exploitable path even without a recorded incident; classify the path, not the discovery method. No new security exception is authorized.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** `package.json` and the root importer in `pnpm-lock.yaml` declare matching pinned packages. No dependency changes are required.
- [x] **Dependency Versions:** `pnpm bkit:deps:outdated` ran on 9 December and exited 1 with its outdated-package report: coverage/Vitest 5.1.0 → 5.1.2, lint-staged 17.6.0 → 17.6.3, oxlint-tsgolint 7.0.2006 → 7.0.2009, oxlint 1.92.0 → 1.96.0, Prettier 3.9.10 → 3.10.1, Node types 24.19.2 → 26.6.11, cross-spawn 7.0.6 → 8.0.0 and Vite 6.4.5 → 8.4.0. These are inventory, not an upgrade task. Node 24.16.0 satisfies `.nvmrc` and the engine range; pnpm 10.34.9 matches the manifest. Installed TypeScript 7.0.2 and tsx 4.23.15 were checked; Git 2.56.0 and GitHub CLI 2.102.0 are available. The initial tsx version check was sandbox-refused and its one host-approved retry succeeded. No backend version pairing applies. The plan has not run build tests.
- [x] **Existing-Solution Search (reuse over duplicate):** The existing rule, form, interview, reviewer, conversion and instruction-sync paths are recorded in `Reuse Inventory`.
- [x] **User Context:** The supplied input and required source files are accessible. Tracker facts were read through the configured GitHub fallback after the CLI returned exit 80 with a network failure. Related issue content adds no scope.
- [x] **Project Context:** Canonical ledger queries covered all 939 decision, 168 knowledge, 607 deferral and 328 failure winners without malformed lines or an unread next page. Relevant entries inform the instruction store, template ownership, guard wording, text ceiling and overlap notes.
- [x] **Project Documents:** The four required topics were assessed through `.agents/docs.md`, as recorded below.
- [x] **Prerequisite Plans:** None. The existing instruction registry, issue conversion, review and LOW-handling paths are already present. The manager issue is a separate owner of row 6, not a build prerequisite for rows 1–5 and 7.

### Conditional

- **Secrets & Env Vars:** Not applicable; no new credentials, environment variables or service roles.
- **Schema State:** Not applicable; no database or persistent-record shape changes.
- [x] **Architecture & UI:** Canonical source and generated-copy placement follow `docs/architecture.md`. No UI change.
- **Observability:** Not applicable; no new logs, audit tables, traces or telemetry.
- **Deployments & Setup:** Not applicable; this plan changes authoring contracts, with no release, CI workflow, branch behavior or local setup change.
- **Notifications:** Not applicable; no alerts or toasts.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** The owner has ticked its confirmation.
- [ ] **Breaking Changes confirmed:** The owner has ticked its confirmation.
- [ ] **Open Questions confirmed:** The owner has ticked its confirmation.
- [ ] **Security & Privacy checked:** The applicable instruction and privacy controls are preserved.
- [ ] **Reuse Inventory complete:** Every capability has searched existing candidates and a decision.
- [ ] **Reuse reasons:** No new files require a `NEW` reason.
- [ ] **Gate 1 — Verified:** All Core and applicable Conditional items and the human confirmations are complete.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | Re-consulted `docs/architecture.md` § Package boundaries, Consumer Integration Model, File placement | Covered | Author the initial whole-rule bullets in the six named source prompts before claiming carrier parity; retain final same-group mirror regeneration. Add no component or alternate instruction store. |
| Technology | `docs/technology.md` | Yes | Re-consulted `docs/technology.md` § Stack, Build & Output, Conventions | Covered | Use the existing instruction tool's replacement-only sync contract; insert new carrier bullets explicitly. Keep current Markdown, YAML, pnpm and installer conventions without dependency changes. |
| Security | `docs/security.md` | Yes | `docs/security.md` § Authorization, Input validation, Untrusted Content & Prompt Injection, Public repo content, PII | Covered | Preserve safeguards and untrusted-input handling. Scan added tracked evidence without publishing private identifiers. |
| Testing | `docs/testing.md` | Yes | Re-consulted `docs/testing.md` § Tiers this project has, A guard asserts the rule, not the sentence that explains it, Which tier does a behaviour need?, Test first, Runner configuration | Covered | Add a failing Unit case for both fields in all six forms before editing the YAML. Extend the existing form-structure assertions and preserve required fields and references. Matrix targets name executable check files; owning tasks record precise prose inspections. Keep recorded prompt/workflow totals through scoped wording edits before unstaged worker checks. Static parity cannot prove model judgment; no new model trial is planned. |
| Responsibilities | `docs/areas.md` | Yes | `docs/areas.md` § Shared, Templates | Covered | Keep the shared rule and copy-and-own intake forms in their current ownership boundaries. |
| Capability reuse | `docs/capabilities.md` | Yes | `docs/capabilities.md` § capability register and generated graph | Partial | The map describes engine symbols, not prose contracts; source text and the instruction registry provide the decisive evidence. |
| Authoring and instructions | `.bkit/authoring.md`, `.bkit/instructions.md` | Yes | `.bkit/authoring.md` § All Agent-Read Files, Docs, Before You Save; `.bkit/instructions.md` § Rules, Clauses, Local Instructions | Covered | Preserve one canonical rule; synchronize carriers and catalogue entries with the existing tool. |
| Data schema | `docs/data-schema.md` | No — no database or serialized record change | None | Not applicable | Keep the new intake fields as agent-read text; add no engine schema or migration. |
| Design system | `docs/design.md` | No — no UI layout or interaction implementation | None | Not applicable | None. |
| Observability | `docs/observability.md` | No — no new logging or metrics | None | Not applicable | None. |
| Deployments | `docs/deployments.md` | No — no release or CI behavior change | None | Not applicable | Existing build verification uses current scripts without changing their definition. |
| Setup | `docs/setup.md` | No — no setup change | None | Not applicable | None. |
| Noise | `docs/noise.md` | No — no suppression or signal policy change | None | Not applicable | Existing LOW handling is reused. |
| Notifications | No notifications document is indexed | No — no alerts or toasts | `.agents/docs.md` § Project Documents | Not applicable | None. |

## Data Schema Integration

The two intake fields are agent-read Markdown or form content. They do not add a CLI flag, engine-parsed marker, JSONL field or database schema. Existing issue bodies remain readable, including an older issue that lacks these fields.

### Data Schema Usage

None.

### Data Schema Changes

None. No migration is needed for agent-read wording.

## Reuse Inventory

Searches used the current sources, `docs/capabilities.md`, the instruction store and the existing stack conventions. This is an authored-contract change, so a new framework built-in or external library does not apply. The existing Markdown, YAML, instruction-sync and install tooling supplies the required mechanisms.

**Search record:** `rg -l 'Smallest fix|smallest (change|fix|approach)|Alternative Approaches|Basic Principles'` located the rule and plan homes. `rg -l 'Grill|Alternative Approaches|LOW|Issue shapes|Smallest fix'` across `.bkit/core/workflows`, `.bkit/core/prompts`, `.bkit/core/docs/templates`, `.bkit/core/.agents`, `.bkit/core/.bkit/trackers.md` and `.bkit/instructions.md` located the handoffs. `rg --files --hidden .bkit/templates` and reads of both form sets found the existing form candidates. Review follow-up searches of `instructions-sources.test.ts`, `instructions-coverage.test.ts` and `templates-content.test.ts` found the existing source-parity, carrier and complete field-array checks; bounded reads of `checkCarry` and `syncCarry` in `instructions.ts` confirmed that initial whole-rule bullets require explicit insertion. The capability-map search found engine ownership, not a competing prose mechanism; the source reads corroborate that limitation. Local knowledge records require checking the rule's labelled structure rather than pinning its explanatory sentences.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Canonical necessity question | `.bkit/core/.agents/rules.md` | Rule-home search and Basic Principles read | Existing Basic Principles, scope, completeness and end-state rules | EXTEND | Add one labelled rule with the approved question, preserving existing constraints. Task 1. |
| Shared carriers and contract registration | `.bkit/instructions.md` | Handoff search; Format, Rules, Clauses and Local Instructions reads | Existing rule carry lists, clauses and sync registry | EXTEND | Register the rule and only the phase-specific uses that act on it. Tasks 1–5. |
| Form-structure regression coverage | `.bkit/core/engine/audits/templates/templates-content.test.ts` | Field-check search and bounded read of `filing starters preserve all consumed headings and reference fields` | Existing complete shipped-label arrays, required-field and reference assertions | EXTEND | Add the six-form Unit regression first, then update the existing shipped-label arrays and check the adopted forms under their current names. Task 2. |
| Intake shape | `.bkit/core/.bkit/trackers.md` | Issue-shape search and full Issue shapes read | Existing idea, change and bug shapes | EXTEND | Add the smallest-fix and evidence lines without altering machine-read lines. Task 2. |
| Shipped Feature form | `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml` | Hidden form inventory and full read | Existing Problem, Outcome and Decisions fields | EXTEND | Add the two approved fields in this existing form. Task 2. |
| Shipped Task form | `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml` | Hidden form inventory and full read | Existing change-shape form | EXTEND | Add the two approved fields while preserving task and test fields. Task 2. |
| Shipped Bug form | `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml` | Hidden form inventory and full read | Existing reproduction and evidence fields | EXTEND | Distinguish discovery evidence and the smallest fix without weakening reproduction. Task 2. |
| Adopted idea form | `.github/ISSUE_TEMPLATE/bkit-idea.yml` | Adopted-form inventory and full read | Existing locally adopted form | EXTEND | Carry the same fields under its current name, preserving local guide text. Task 2. |
| Adopted change form | `.github/ISSUE_TEMPLATE/bkit-change.yml` | Adopted-form inventory and full read | Existing locally adopted form | EXTEND | Carry the same fields under its current name, preserving task structure. Task 2. |
| Adopted Bug form | `.github/ISSUE_TEMPLATE/bkit-bug.yml` | Adopted-form inventory and full read | Existing locally adopted form | EXTEND | Add the approved intake fields without replacing local custom content. Task 2. |
| Issue-audit intake coverage | `.bkit/core/docs/templates/bkit-audit-issues.md` | Handoff search and full template read | Existing Triage probe, readiness evidence and Suggested Issues | EXTEND | Have the existing audit call for both lines; it proposes improvements and does not cut scope or rewrite the tracker. Task 2. |
| Direct issue-to-plan handoff | `.bkit/core/prompts/bkit-build-plan-convert.md` | Handoff search and full prompt read | Existing input carry-over and plan setup | EXTEND | Preserve the smallest fix, its evidence and earlier decision in the existing alternatives section. Task 2. |
| Form catalogue | `.bkit/core/.bkit/templates.md` | Issue forms section read | Existing Asks for and adoption guidance | EXTEND | Describe the two new fields without changing adoption or renaming behavior. Task 2. |
| First owner choice in design | `.bkit/core/workflows/bkit-design.md` | Grill search and Step 3 read | Existing open-decision frontier and owner batch | EXTEND | Put an undecided smaller fix first in the existing batch, preserving settled answers and runtime routes. Task 3. |
| Unsupported design-part caveat | `.bkit/core/prompts/bkit-design-review-1.md` | Handoff search and full prompt read | Existing feasibility, reuse and size caveats | EXTEND | Add the approved caveat within the first reviewer's existing output and verdict rules. Task 3. |
| Workflow catalogue | `.bkit/core/.bkit/workflows.md` | Grill and workflow contract search | Existing design and plan descriptions | EXTEND | Keep the catalogue aligned with the changed design interview. Task 3. |
| Prompt catalogue | `.bkit/core/.bkit/prompts.md` | Handoff and Special Behaviors searches | Existing rows for convert, reviews, generation and challengers | EXTEND | Describe changed responsibilities without adding a role. Tasks 2–5. |
| Smallest approach in plan shape | `.bkit/core/docs/templates/bkit-plan.md` | Alternatives search and template read | Existing Alternative Approaches & Recommendations section | EXTEND | Make its first placeholder carry approach, omissions, trade-offs and adoption. Filling rules remain in prompts. Task 4. |
| No-design plan evaluation | `.bkit/core/prompts/bkit-plan-generate.md` | Handoff search and Contract read | Existing alternatives, open questions and source hierarchy | EXTEND | Evaluate only a missing choice and carry an earlier owner or design answer. Task 4. |
| Plan-review finding | `.bkit/core/prompts/bkit-plan-review-1.md` | Handoff search and full prompt read | Existing alternatives step 7 and source-coverage findings | EXTEND | A smaller approach meeting all criteria is a finding, not an optional suggestion. Task 4. |
| Bug challenger's real-path assessment | `.bkit/core/prompts/bkit-build-challenge-1.md` | Handoff search and full prompt read | Existing severity and finding blocks | EXTEND | Apply LOW when no real current path produces the input; keep the output shape. Task 5. |
| Security challenger's real-path assessment | `.bkit/core/prompts/bkit-build-challenge-2.md` | Handoff search and full prompt read | Existing security vectors, severity and finding blocks | EXTEND | Apply the same criterion while preserving real attacker and accidental paths. Task 5. |
| Existing text-total record | `scripts/gate/bkit-text-ceiling.json` | Read the record, `docs/testing.md` § text ceiling and the canonical knowledge row about unstaged edits | Existing owner-controlled ceiling record and permitted lower command | EXTEND | Preserve recorded totals through scoped wording edits before each worker completion check; retain the existing owner-only increase route. Task 5 verifies the final record. |

## Architecture & Component Changes

The architecture remains the existing payload-to-host pipeline. Change the canonical sources below, then regenerate the installed copies. No new engine command, review agent, approval stage or runtime component is introduced. Task numbers identify the implementing handoff.

**Ledger rows:** `885-owner-seven-touchpoints`, `885-oos-manager-row-six`, `885-oos-trial-reviewer-synthesis-writers-reuse`, `885-oos-line-targets-deletion-gates-abstractions`

### Database Migrations

None.

### Shared rule and instruction ownership

#### [MODIFY] `.bkit/core/.agents/rules.md`

- **Existence Check:** Read Basic Principles in the existing source.
- Add a labelled `Smallest change` rule containing the approved question once. Define smallest by the finished system's moving parts, preserve completeness, and present the trade-offs for the owner's choice. Keep the existing scope, reuse, end-state and approval rules.

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** Read Format, Rules, Clauses and Local Instructions.
- Register the new rule with exactly six source-prompt carriers: `bkit-build-plan-convert`, `bkit-design-review-1`, `bkit-plan-generate`, `bkit-plan-review-1`, `bkit-build-challenge-1` and `bkit-build-challenge-2`. Task 1 inserts the initial whole-rule bullet in each prompt's Rules block in canonical rule order. The sync tool replaces retired wording; it does not insert an absent rule. Phase text names its own action and uses the registered rule. Reuse one shared clause for identical challenger classification wording when the existing tool requires it; keep local phase details local.

### Issue intake and conversion

#### [MODIFY] `.bkit/core/.bkit/trackers.md`

- **Existence Check:** Read Issue shapes and its field contracts.
- Add `Smallest fix` and an evidence line distinguishing observed real-run problems from code-reading discoveries. For the latter, describe the real sequence when known and preserve an explicit unknown when it is not. Record omissions and trade-offs without replacing Narrative, Outcome, acceptance criteria or reproduction.

#### [MODIFY] `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml`

- **Existence Check:** Read the current shipped Feature form.
- Add the two intake fields to the existing form.

#### [MODIFY] `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml`

- **Existence Check:** Read the current shipped Task form.
- Add the same fields while preserving the existing task blocks and test contract.

#### [MODIFY] `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml`

- **Existence Check:** Read the current shipped Bug form.
- Add the same fields alongside the existing reproduction and evidence fields.

#### [MODIFY] `.github/ISSUE_TEMPLATE/bkit-idea.yml`

- **Existence Check:** Read the adopted idea form.
- Add the approved fields under its existing name and keep local guide content.

#### [MODIFY] `.github/ISSUE_TEMPLATE/bkit-change.yml`

- **Existence Check:** Read the adopted change form.
- Add the approved fields under its existing name and keep local task content.

#### [MODIFY] `.github/ISSUE_TEMPLATE/bkit-bug.yml`

- **Existence Check:** Read the adopted Bug form.
- Add the approved fields without replacing the project's custom content.

#### [MODIFY] `.bkit/core/engine/audits/templates/templates-content.test.ts`

- **Existence Check:** Read the shipped-form helper and `filing starters preserve all consumed headings and reference fields`.
- Extend that existing structural check's complete shipped-label arrays for the two approved fields, preserving all current required-field and reference assertions. Parse the three adopted forms from `.github/ISSUE_TEMPLATE` in the same case and check both added field labels and the retained local field/reference structure. The shipped-form helper alone does not cover adopted copies. Assert labels and form structure rather than explanatory prose.

#### [MODIFY] `.bkit/core/docs/templates/bkit-audit-issues.md`

- **Existence Check:** Read the audit template.
- Extend its existing triage/readiness probe to call for the two intake lines, record missing evidence honestly and present the smallest-fix trade-offs. Keep its read-only tracker contract, ranking rules and finding schema.

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-convert.md`

- **Existence Check:** Read the complete conversion prompt.
- Task 1 inserts the initial whole-rule bullet in its Rules block; task 2 changes the conversion contract.
- Carry the issue's smallest fix, evidence and prior answer into Alternative Approaches & Recommendations. Apply this to both an existing plan being refreshed and a newly created short plan. Add that existing section to the short-plan shape when absent. Preserve the issue's outcomes and tasks; the converter does not reopen a settled choice or silently adopt a different scope.

### Design and plan handoffs

#### [MODIFY] `.bkit/core/workflows/bkit-design.md`

- **Existence Check:** Read Step 3 — Grill and its decision-frontier routes.
- When an undecided smaller fix exists, make it the first question in the existing owner batch, comparing it with the issue as written and stating its omissions and trade-offs. Preserve the existing settled-answer, skip, headless and interview-limit routes; no new pause is added.

#### [MODIFY] `.bkit/core/prompts/bkit-design-review-1.md`

- **Existence Check:** Read the complete first design review prompt.
- Task 1 inserts the initial whole-rule bullet in its Rules block; task 3 changes the review action.
- Raise the approved caveat for a design part serving no success criterion or guarding a case nobody has seen. Keep the current caveat and verdict structure; the reviewer proposes and does not delete scope.

#### [MODIFY] `.bkit/core/docs/templates/bkit-plan.md`

- **Existence Check:** Read the full installed template and its matching source location.
- Keep the existing section. Its first entry is the smallest-approach shape: approach, what it leaves out, what it gives up and whether it is taken. A designed plan's entry cites the design. Put the authoring rule in the generator and reviewer, consistent with template ownership.

#### [MODIFY] `.bkit/core/prompts/bkit-plan-generate.md`

- **Existence Check:** Read the generator's current Contract and section order.
- Task 1 inserts the initial whole-rule bullet in its Rules block; task 4 changes the generation contract.
- Fill that first entry on no-design runs, including issues without new intake fields. Carry earlier answers forward. An undecided larger choice goes into the existing open questions with options, recommendation and default; a designed plan follows and cites the design.

#### [MODIFY] `.bkit/core/prompts/bkit-plan-review-1.md`

- **Existence Check:** Read the complete reviewer and its alternatives step.
- Task 1 inserts the initial whole-rule bullet in its Rules block; task 4 changes the review action.
- A smaller alternative meeting every success criterion becomes a finding under the existing critical plan-choice handling, requiring an owner choice if it changes the plan. Do not invent a new severity, verdict or approval mechanism. A designed plan continues to follow its source.

### Build challenge and generated delivery

#### [MODIFY] `.bkit/core/prompts/bkit-build-challenge-1.md`

- **Existence Check:** Read the complete bug challenger prompt.
- Task 1 inserts the initial whole-rule bullet in its Rules block; task 5 changes classification.
- Assess whether a real current path produces a finding's input before assigning severity. Assign `LOW` when none does. Preserve findings and the existing deferral route.

#### [MODIFY] `.bkit/core/prompts/bkit-build-challenge-2.md`

- **Existence Check:** Read the complete security challenger prompt.
- Task 1 inserts the initial whole-rule bullet in its Rules block; task 5 changes classification.
- Apply the same real-path criterion. Untrusted external input and an honest accidental path can be real paths; absence of a prior incident alone does not establish absence of a current path. Keep the security vectors, goal marks and existing handling.

#### [MODIFY] `.bkit/core/.bkit/templates.md`

- **Existence Check:** Read Issue forms and adoption guidance.
- Update the existing field descriptions for the approved additions; keep adoption behavior unchanged.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`

- **Existence Check:** Read the design and shared workflow contract entries.
- Align the design interview description with its first smaller-fix question.

#### [MODIFY] `.bkit/core/.bkit/prompts.md`

- **Existence Check:** Read the relevant agent and Special Behaviors entries.
- Align the existing convert, design review, plan generation/review and challenge descriptions. No role is added or removed.

Installed `.agents/rules.md`, `.bkit/` catalogues, `docs/templates/` and provider mirrors are generated outputs of these source changes. Render with the existing upgrade command rather than editing them directly. Refresh the existing render baselines only where the source changes require it. Retain the existing text-ceiling policy. Each worker keeps both folder totals equal to their recorded values through wording edits within the scoped sources before its completion check, preserving required content and whole-rule bullets. Workers do not stage files or call `lower` on unstaged edits, because it counts the index. If the required content cannot fit without weakening it, report the blocker through the existing owner-only increase route; this plan authorizes no increase, gate change or new target.

#### [MODIFY] `scripts/gate/bkit-text-ceiling.json`

- **Existence Check:** Read the existing prompt/workflow records and the rule for updating them.
- Keep the existing record when the scoped edits preserve its totals. The permitted lower operation requires staged inputs and remains outside unstaged worker completion; no task relies on it to make a check pass. The existing owner-only increase route remains unchanged.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None. Existing artifacts are extended in place. Generated mirrors remain generated outputs, and existing form names remain in use. No old implementation, exported symbol or approval mechanism is replaced.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.agents/rules.md` → `.agents/rules.md` | Add the canonical labelled question in Basic Principles and regenerate its installed block. Task 1 authors it; task 5 renders it. |
| `.bkit/instructions.md` | Register the rule, carriers and phase-specific contracts; run the existing sync checks. Tasks 1–5. |
| `.bkit/core/.bkit/trackers.md` → `.bkit/trackers.md` | Add the two intake lines and their carry-over expectations. Task 2. |
| `.bkit/core/docs/templates/bkit-audit-issues.md` → `docs/templates/bkit-audit-issues.md` | Extend the existing intake/readiness probe. Task 2. |
| `.bkit/core/.bkit/templates.md` → `.bkit/templates.md` | Describe the added fields in the current form rows. Task 2. |
| `.bkit/core/.bkit/workflows.md` → `.bkit/workflows.md` | Describe the existing Grill's first undecided smaller-fix question. Task 3. |
| `.bkit/core/docs/templates/bkit-plan.md` → `docs/templates/bkit-plan.md` | Shape the existing first alternatives entry. Task 4. |
| `.bkit/core/.bkit/prompts.md` → `.bkit/prompts.md` | Keep the existing agents' responsibilities aligned with conversion, review, generation and classification changes. Tasks 2–5. |
| `docs/decisions.jsonl` | Planning records the existing owner decision, with the manager's bounded form interpretation distinguished from new owner approval. No runbook task writes this row. |
| `docs/deferrals.jsonl` | Planning records each Exempt row below. No runbook task writes these rows. |

The existing document index already lists these homes; no new indexed topic is introduced. Architecture, technology, schema, observability and testing policy stay current without unrelated edits. There are no scheduled jobs to document.

## Rollback Strategy

Code-only — `git revert` sufficient. Revert the implementation's source and generated-output changes together, then regenerate with the existing installer so every host sees the restored contracts. No database rollback, credential rotation or persistent-data conversion is required. Already written issues retain their extra text fields and remain readable.

## Agent Execution Runbook

One group contains the source changes and their generated delivery. Each task updates the existing instruction registry entries alongside its source edit. Before editing a prompt or workflow, inspect its existing entries with `pnpm instructions:show --file {basename}` and preserve the unchanged output contracts. Task 1 explicitly inserts the six initial whole-rule bullets before claiming source-carrier parity. Source-only task completion does not claim the final installed copies are current until task 5. Each worker keeps the prompt and workflow folder totals equal to the existing ceiling record through scoped wording edits before its completion check; `lower` counts staged inputs and cannot repair its unstaged edits.

For matrix rows 1–9, use the existing `the repo store matches rules.md` case in `instructions-sources.test.ts` where rule-source parity applies, and `has no coverage findings` and `every prompt carries verbatim each rule its carry line names` in `instructions-coverage.test.ts` for registration and declared-carrier integrity. Task 2 first runs the new six-form Unit regression against baseline YAML and records the missing-field failure. After the form changes, it reruns the regression and `filing starters preserve all consumed headings and reference fields` in `templates-content.test.ts`. These checks prove structure and parity only. Each task records its named source sections and inspection result in its existing build-step output; those results establish the planned prose contracts without claiming observed model behavior.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Carry the approved question through existing handoffs

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Establish the canonical question and its shared carriers
  - **READ:** `docs/architecture.md`: canonical payload ownership and file placement.
  - **READ:** `docs/technology.md`: current instruction tooling and source conventions.
  - **READ:** `docs/security.md`: preserve approval, untrusted-content and privacy boundaries.
  - **READ:** `docs/testing.md`: authored-text validation and tier selection.
  - **READ:** `.bkit/authoring.md`: shared wording, labelled rules and template ownership.
  - **READ:** `docs/capabilities.md`: the existing capability map, supplemented by the source searches in Reuse Inventory.
  - **UPDATE:** `.bkit/core/.agents/rules.md`: add the approved question under Basic Principles with the smallest-moving-parts meaning and owner choice.
  - **UPDATE:** `.bkit/instructions.md`: register the rule and the six named carriers without changing code-writing agents or adding a second question.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-convert.md`: insert the initial whole-rule bullet in its Rules block, in canonical rule order.
  - **UPDATE:** `.bkit/core/prompts/bkit-design-review-1.md`: insert the same initial whole-rule bullet in its Rules block, in canonical rule order.
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-generate.md`: insert the same initial whole-rule bullet in its Rules block, in canonical rule order.
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-review-1.md`: insert the same initial whole-rule bullet in its Rules block, in canonical rule order.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-challenge-1.md`: insert the same initial whole-rule bullet in its Rules block, in canonical rule order.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-challenge-2.md`: insert the same initial whole-rule bullet in its Rules block, in canonical rule order.
  - **DONE WHEN:** The source rule contains the exact approved question, its registered carriers have one owner, and existing completeness, end-state, scope and safeguard rules remain intact; the rule-source and carrier contract in matrix row 1 is satisfied by the named existing parity checks after all six initial bullets exist. Record inspection of Basic Principles and all six Rules blocks, including canonical order and unchanged safeguards, before completing this task.
  - **TEST FIRST:** n/a — authored rule and instruction-registry documentation only; existing Static checks validate the contracts without a new prose-pinning test.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Carry smallest-fix and discovery evidence from intake into direct conversion
  - **READ:** `docs/architecture.md`: form starter, adopted-copy and managed-template ownership.
  - **READ:** `docs/technology.md`: existing Markdown and YAML conventions.
  - **READ:** `docs/security.md`: issue text remains evidence and grants no authority.
  - **READ:** `docs/testing.md`: validate field structure and preserve current tests.
  - **READ:** `.bkit/authoring.md`: document and template instructions.
  - **READ:** `docs/areas.md`: preserve starter, project-owned and managed-template responsibilities.
  - **READ:** `.bkit/core/.bkit/templates.md`: preserve copy-and-own adoption semantics and local fields.
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: add Smallest fix and observed-versus-code-reading evidence to the existing issue shapes.
  - **UPDATE:** `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml`: add the approved fields to the shipped Feature starter.
  - **UPDATE:** `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml`: add them to the shipped Task starter without changing its runbook contract.
  - **UPDATE:** `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml`: add them without weakening existing reproduction and evidence fields.
  - **UPDATE:** `.github/ISSUE_TEMPLATE/bkit-idea.yml`: add the fields under the existing adopted name and retain local guide content.
  - **UPDATE:** `.github/ISSUE_TEMPLATE/bkit-change.yml`: add the fields under the existing adopted name and retain local task content.
  - **UPDATE:** `.github/ISSUE_TEMPLATE/bkit-bug.yml`: add the fields and preserve local custom content.
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: add the named TEST FIRST case across both three-form sets. Extend `filing starters preserve all consumed headings and reference fields` for both added fields in the three complete shipped-label arrays; retain existing required-field and reference assertions, and extend the same structural case to parse and check all three adopted forms under their current names.
  - **UPDATE:** `.bkit/core/docs/templates/bkit-audit-issues.md`: have the existing triage/readiness probe call for both lines without writing tracker changes or altering ranking.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-convert.md`: carry the fields and earlier answer into the existing alternatives section for new and refreshed plans, preserving source outcomes and tasks.
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: align the existing Asks for descriptions.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: align the conversion description.
  - **UPDATE:** `.bkit/instructions.md`: register the changed intake, audit and conversion instructions in their existing homes.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** All six forms, the shape guide and the audit call for both fields; conversion preserves the smallest fix, its evidence and prior choice without a new approval stage; matrix rows 2–3 are satisfied and no adopted form is renamed or deleted. Record the initial missing-field failure and the passing result after editing the forms. The updated existing form-structure case passes for all six files with current required/reference assertions retained. Record inspection of Issue shapes, the audit's Step 3 — Triage, and the converter's Process new-plan and refresh branches for both fields, omissions, trade-offs, prior answers and preserved outcomes/tasks.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `shipped and adopted issue forms capture smallest fix and discovery evidence` fails on baseline YAML when either approved field is missing in any of the six forms. Check each form by filename and field, including the discovery distinction on both Bug forms that already have a general Evidence field.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Put the undecided smaller choice first in design and review unsupported parts
  - **READ:** `docs/architecture.md`: existing workflow and specialist-prompt ownership.
  - **READ:** `docs/technology.md`: canonical source and generated-copy conventions.
  - **READ:** `docs/security.md`: existing owner authority and untrusted-input contract.
  - **READ:** `docs/testing.md`: Static validation of authored workflow contracts.
  - **READ:** `.bkit/authoring.md`: prompt/workflow and shared-wording rules.
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: place the smaller-fix choice first in the existing Grill batch when it is open, carrying settled answers and current runtime routes.
  - **UPDATE:** `.bkit/core/prompts/bkit-design-review-1.md`: add the caveat for a part without a success criterion or an unseen guarded case, retaining its existing verdict rules.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: align the design interview description.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: align the first design reviewer's scope.
  - **UPDATE:** `.bkit/instructions.md`: align the changed workflow/prompt carriers without copying a second canonical question.
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** The Grill's existing open-question batch leads with an undecided smaller choice and carries its omissions and trade-offs; the reviewer has the approved caveat; matrix rows 4–5 are satisfied without new agents, pauses or changed synthesis instructions. Record inspection of Step 3 — Grill for first-choice ordering, settled answers, skip, headless and interview-limit routes, and of the reviewer's Process and Output format for both caveat triggers, retained verdict fields and owner choice; the named registry checks pass.
  - **TEST FIRST:** n/a — workflow and reviewer prose only; existing Static checks cover structure and registered instructions, and no new model trial is authorized.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Close the no-design planning gap and retain decisions through review
  - **READ:** `docs/architecture.md`: existing template and plan-agent ownership.
  - **READ:** `docs/technology.md`: current template and instruction tooling.
  - **READ:** `docs/security.md`: preserve owner authority and safeguards.
  - **READ:** `docs/testing.md`: authored-text contracts and evidence limits.
  - **READ:** `.bkit/authoring.md`: keep plan shape in the template and filling rules in prompts.
  - **READ:** `.bkit/core/prompts/bkit-plan-update.md`: preserve unchanged alternatives and owner answers through critique application.
  - **READ:** `.bkit/core/prompts/bkit-plan-scope-check.md`: retain existing source, completeness and scope boundaries.
  - **UPDATE:** `.bkit/core/docs/templates/bkit-plan.md`: shape the first existing alternatives entry with approach, omissions, trade-offs and adoption.
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-generate.md`: fill the no-design evaluation, ask about an undecided larger choice in existing open questions and cite a design or earlier decision when present.
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-review-1.md`: make a smaller alternative meeting every success criterion a finding in the existing review output; preserve design coverage and owner choice.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: align existing generation and review descriptions.
  - **UPDATE:** `.bkit/instructions.md`: register the shared plan contract and phase-specific actions.
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** Matrix rows 6–7 hold for no-design inputs, older issues without the fields and designed plans; alternatives lead with the required four-part entry, undecided larger choices reach existing open questions and prior answers remain cited without a duplicate question. Record inspection of the template's Alternative Approaches & Recommendations, the generator's Contract and alternatives-filling Process, and the reviewer's alternatives step for all three input routes and a required finding when a smaller approach meets every criterion; the named registry checks pass.
  - **TEST FIRST:** n/a — plan template and prompt documentation only; use existing Static contract validation and retain existing plan conversion and review output shapes.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Apply real-path classification and deliver synchronized contracts on all hosts
  - **READ:** `docs/architecture.md`: source-to-host rendering and real consumer footprint.
  - **READ:** `docs/technology.md`: build and canonical-source conventions.
  - **READ:** `docs/security.md`: preserve real attacker paths, untrusted input and privacy rules.
  - **READ:** `docs/testing.md`: run existing Static, Unit and Integration checks without a new model trial.
  - **READ:** `.bkit/authoring.md`: inspect the sync diff before rewriting carriers.
  - **READ:** `.bkit/cli.md`: existing install, upgrade and check command contracts.
  - **READ:** `.bkit/core/engine/install/modules/index.integration.test.ts`: real temporary consumers and preservation of owned template copies.
  - **READ:** `.bkit/core/engine/install/modules/core.integration.test.ts`: managed core payload delivery on a real filesystem.
  - **READ:** `.bkit/core/engine/render/hosts.test.ts`: existing host transforms.
  - **READ:** `.bkit/core/engine/render/trackers.test.ts`: existing none-tracker rendering and baselines.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-challenge-1.md`: rate a finding LOW when no real current path produces its input, retaining every finding and its existing handling.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-challenge-2.md`: apply the same criterion without downgrading a current accidental or attacker-controlled path merely because no incident was recorded.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: align both challenger descriptions without changing their finding schema or code-writing agents.
  - **UPDATE:** `.bkit/instructions.md`: inspect `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, then run `pnpm instructions:sync` for the expected source/carrier changes. Run `pnpm tsx .bkit/core/engine/cli.ts upgrade` once after the source edits to regenerate the installed copies, and refresh only the affected existing render baselines.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: retain the existing record by keeping the scoped prompt/workflow totals equal to it before every worker completion check; no unstaged worker invokes `lower`, and an increase remains owner-only.
  - **DEPENDS ON:** 1, 2, 3, 4
  - **DONE WHEN:** Matrix rows 8–10 hold; instruction, template, render, ceiling and installer checks, `pnpm build`, the deepest local gate and `bkit check` pass; a fresh built-CLI consumer has the updated contracts on all five hosts, existing LOW routing and safeguards are preserved, and added tracked evidence contains no private identifiers. Record inspection of both challengers' Process severity assignment and Findings Log for absent versus real current input paths and retained finding fields, plus the existing build LOW route and the changed sources' approval, test, safeguard, observability and separate manager-ownership contracts. Record both unchanged folder totals before the worker check; if required content cannot fit, report the blocker for the existing owner route without raising or weakening a gate.
  - **TEST FIRST:** n/a — authored challenger instructions, configuration records and regenerated payload only; no executable logic is changed. Existing integration checks and the fresh-consumer footprint check validate delivery, not a new model-behavior experiment.

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 6 start -->

- [x] **TASK 6:** A design with a rate limit or input check for an attack nobody has seen gets a necessity caveat under `CRITICAL`, and `@bkit-design-update` (step 5, "Apply every `CRITICAL` item") deletes the guard with no owner choice, or refuses and FAILs the design run
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-design-review-1.md:77` · **Round:** 1
  - **DONE WHEN:** The necessity caveat in `bkit-design-review-1` step 8 routes to an owner question in the design's `Risks & Open Questions`, the same way `bkit-plan-review-1:77` routes its smaller alternative to `Open Questions & Assumptions`, so `bkit-design-update` step 5 applies it by asking, never by deleting the part. The caveat also treats a case an accident, untrusted input or an attacker can reach as seen, and never flags a safeguard, test or observability part as unneeded, matching the challenger clause `challenge-low-no-real-path` and the plan's Edge Case "A smaller fix drops required behavior, tests, safeguards or observability → Reject it". Today the manager row (status.jsonl line 84, item 4) cut ", keeping it is the owner's call" from this line, so nothing tells the updater the choice is the owner's. The `.bkit/instructions.md` `[smallest-change]` line for `bkit-design-review-1` and every host mirror match.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions-coverage.test.ts` `every smallest-change CRITICAL line routes the choice to an owner question` fails on the `[smallest-change]` store line for `bkit-design-review-1`, which records a `CRITICAL` necessity caveat and names no `Open Questions` route, while the `bkit-plan-review-1` line passes; the test derives the lines from the store's `[smallest-change]` tag rather than a hand-written list.

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [x] **TASK 7:** A consumer design's safeguard against an attack nobody has seen yet (rate limit, webhook signature check, replay guard) is flagged as a necessity caveat under `CRITICAL`, and `@bkit-design-update` deletes it with no owner question
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-design-review-1.md:77` · **Round:** 1
  - **DONE WHEN:** The necessity caveat at `.bkit/core/prompts/bkit-design-review-1.md:77` is raised as an owner question in the design's `Risks & Open Questions` (the routing `bkit-plan-review-1.md:77` already uses), not as a `CRITICAL` item to apply. `bkit-design-update` step 5 ("Apply every `CRITICAL` item", `.bkit/core/prompts/bkit-design-update.md:66`) then keeps the guarded part verbatim until the owner answers. Path today: `bkit-design.md` Step 6 routes `CONCERNS` straight to Step 8 with no owner pause. The design-update agent applies the caveat. The plan "follows and cites that design", and the security challenger judges `goal` against a plan that no longer names the guard. Run row 84 in `status.jsonl` cut ", keeping it is the owner's call" from this line, but kept the matching fix for plan-review-1. This contradicts the plan's Edge Case ("it does not delete the part automatically") and its Security & Privacy line ("[not] let an agent weaken ... safeguards").
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions-coverage.test.ts` `a smallest-change review caveat reaches the owner as a question, never as an applied edit` fails on the `[smallest-change]` line for `bkit-design-review-1` in `.bkit/instructions.md`. That line records under `CRITICAL` but names no owner-question section. Derive the checked lines from every `[smallest-change]` line that says `CRITICAL`, so the plan-review-1 line (which names `Open Questions & Assumptions`) passes and the design-review-1 line fails.

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [x] **TASK 8:** A headless design run (`GRILL_ASK` = false, a `bkit-cloud.yml` dispatch) or an owner who answers "stop" leaves the new smaller-change `Q1` unanswered, the Grill takes its recommended smaller change as given, and the design is built on a cut scope no owner chose
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-design.md:277` · **Round:** 1
  - **DONE WHEN:** The smaller-change `Q1` bullet pins `Default if unanswered` to the issue as written, so the `GRILL_ASK` = false walk (Step 3 sub-step 1) and a human stop record the larger scope as `Assumed, not confirmed` and never assume the cut. This matches the plan's Edge Case "Suggest, never decide … no agent cuts scope by itself", while the existing headless and stop routes stay as they are. The `.bkit/core/.bkit/workflows.md` Step 3 row, the `.bkit/instructions.md` `[smallest-change]` workflow line, `bkit-design.none.txt` and every host copy match.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `the Grill's smaller-change question defaults to the issue as written` fails because the `Q1` smaller-change bullet in `bkit-design.md` Step 3 names no `Default if unanswered`, so the generic `Default if unanswered: the design assumes A` line makes the recommended option the default.

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** A no-design plan that goes larger already asks the smaller choice in `Open Questions & Assumptions` (generator rule `Smallest alternative`), yet `@bkit-plan-review-1` still raises it as `CRITICAL` because an open question is not a rejection, so `@bkit-plan-update` asks the owner a second time; a designed plan whose design never named the alternative gets its settled approach reopened the same way — gaps carried by task 12
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-plan-review-1.md:77` · **Round:** 1
  - **DONE WHEN:** The reviewer's smaller-alternative line fires only for a plan with no source design, and only when `Open Questions & Assumptions` does not already ask that choice. A designed plan keeps following and citing its design, as the plan's Success Criteria ("A plan with a design follows and cites that design") and Process Sketch ("cites and carries that answer instead of reopening it") require. The owner then sees the choice once, and re-review round 2 (`bkit-plan.md` Step 5) does not raise it again. The `.bkit/instructions.md` `[smallest-change]` line for `bkit-plan-review-1` and every host mirror match.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked` fails because `bkit-plan-review-1.md:77` exempts only an alternative that a design or owner decision "rejected". Neither the generator's own `Open Questions & Assumptions` entry for the same choice nor a source design that settled the approach is exempt.

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** A diff adds an unauthenticated route or an injectable helper that no deployed caller reaches yet; the security challenger reads "no real path produces its input today" as true, rates the finding `LOW`, and the build defers it instead of fixing it
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-challenge-2.md:88` · **Round:** 1
  - **DONE WHEN:** Beside the shared `challenge-low-no-real-path` clause (`.bkit/instructions.md:3984`), `bkit-build-challenge-2` states two things. First, "today" means the code the diff leaves. Second, a path that untrusted input or an attacker can reach still counts when nobody has exploited or seen it yet. The shared line carries neither. The plan required both for this prompt ("Untrusted external input and an honest accidental path can be real paths; absence of a prior incident alone does not establish absence of a current path", plan Architecture § `bkit-build-challenge-2.md`, Task 5). Run row 84 merged the challengers onto one line without recording this as a departure. Impact: a `LOW` finding becomes a deferral row, never a fix task (`.bkit/core/workflows/bkit-build.md:1163`). The same change also adds a "seen on a real run / found only by reading code" intake field, which pushes a model to read "unseen" as "no path".
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions-coverage.test.ts` `bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause` fails because `.bkit/instructions.md` registers only `challenge-low-no-real-path` (carriers `bkit-build-challenge-*`). No clause registered with `bkit-build-challenge-2` as its carrier keeps a reachable but unobserved attacker or untrusted-input path, in the code the diff leaves, at its severity.

<!-- bkit:task 10 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Group 2 verify decision fixes

<!-- bkit:task 11 start -->

- [x] **TASK 11:** Task 10's planned test still requires a clause whose carriers line names `bkit-build-challenge-2` alone, but the security real-path wording now lives in the shared `challenge-low-no-real-path` clause (carriers `bkit-build-challenge-*`), because a one-carrier clause fails the store's cut-off test; the planned test stays red
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/tools/instructions-coverage.test.ts:426` · **Round:** 1
  - **DONE WHEN:** The shared `challenge-low-no-real-path` clause in `.bkit/instructions.md` stays the one home of the security real-path wording, carried by both `bkit-build-challenge-1` and `bkit-build-challenge-2`. This departs from task 10's plan text ("challenge-2 only, shared LOW clause unchanged") because a clause with one carrier fails `.bkit/core/engine/tools/instructions.test.ts` "every clause reaches the cut-off of one surface it applies to". The taken-over planned test reads that shared clause and checks that `bkit-build-challenge-2` carries it, and that it says "in the code the diff leaves" and that an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`. `.bkit/core/engine/tools/instructions.test.ts` and `.bkit/core/engine/tools/instructions-coverage.test.ts` pass when run in full.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions-coverage.test.ts` `bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause` fails on the shared clause: it requires a store section whose carriers line names `bkit-build-challenge-2` literally, so it finds no match while the shared `challenge-low-no-real-path` clause (carriers `bkit-build-challenge-*`) already carries the real-path wording.

<!-- bkit:task 11 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** `bkit-plan-review-1` still re-raises, as `CRITICAL`, a smaller-change choice the plan generator already asks in `Open Questions & Assumptions`, because its exemption covers a choice that section "already settles", and an open question is not settled; the owner is asked twice
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-plan-review-1.md:77` · **Round:** 1
  - **DONE WHEN:** The smaller-alternative line in `bkit-plan-review-1.md` fires only when no source design exists, no owner decision settles the choice and `Open Questions & Assumptions` does not already ask it (for example "unless a source design exists, an owner decision settles it or that section already asks it"). The `[smallest-change]` line for `bkit-plan-review-1` in `.bkit/instructions.md` and every host mirror match.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked` fails on the `bkit-plan-review-1.md` smaller-alternative line, which exempts a choice `Open Questions & Assumptions` "already settles" and never one that section already asks.

<!-- bkit:task 12 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 2 findings

<!-- bkit:task 13 start -->

- [x] **TASK 13:** A headless design run (`GRILL_ASK` = false, a `bkit-cloud.yml` dispatch) or an owner "stop" leaves the smaller-change `Q1` unanswered, and Step 3 still records it under `Assumed, not confirmed` with its recommended answer (the smaller change), so `decisions record --from-grill` writes the scope cut as a `decision-answer` row and the unreviewed draft scenario is built on it
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-design.md:319` · **Round:** 2
  - **DONE WHEN:** Step 3 records every unanswered question with its `Default if unanswered`, not its `Recommended` answer. Sub-step 1's headless walk (`bkit-design.md:265`, "Take each recommended answer as given") takes each question's default, sub-step 5 (`:319`, "Unanswered at stop → `Assumed, not confirmed`, with the recommended answer") records the default, and the unreviewed-draft label (`:329`, "built from the issue and the recommended answers") names the defaults. The smaller-change `Q1` (`:277`, `Default if unanswered: the issue as written`) then lands as the issue as written in `design-grill-{RUN}.md`, in its `decision-answer` row (`.bkit/core/engine/commands/workflow/decisions.ts:630`, one row per assumed answer) and in the draft, as the plan's Edge Case "Suggest, never decide … no agent cuts scope by itself" and task 8's DONE WHEN ("record the larger scope as `Assumed, not confirmed` and never assume the cut") require. Every other question's default is its recommended option (`the design assumes A`), so their records do not change. The `.bkit/core/.bkit/workflows.md` Step 3 row ("the tree is walked taking each recommended answer as given"), the `.bkit/instructions.md` `bkit-design` store lines, `bkit-design.none.txt` and every host copy match.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `the Grill records an unanswered question with its Default if unanswered` fails because, in the `Step 3 — Grill` section, the `Unanswered at stop` line records "the recommended answer" and the headless walk line takes "each recommended answer as given", so neither names `Default if unanswered` and the smaller-change `Q1` is recorded as its recommendation instead of the issue as written.

<!-- bkit:task 13 end -->
<!-- bkit:task 14 start -->

- [x] **TASK 14:** A plan built from a design that never discussed a smaller alternative gets that design's approach reopened: `@bkit-plan-generate` asks it in `Open Questions & Assumptions` and `@bkit-plan-review-1` raises it as `CRITICAL`, because both exempt a design only when it "settles" the alternative, not when it exists; the passing task 12 test cannot tell the two apart
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-plan-review-1.md:77` · **Round:** 2
  - **DONE WHEN:** The smaller-alternative line at `bkit-plan-review-1.md:77` fires only when no source design exists, no owner decision settles the choice and `Open Questions & Assumptions` does not already ask it, the wording task 12's DONE WHEN gives ("unless a source design exists, an owner decision settles it or that section already asks it"). The `Smallest alternative` clause at `bkit-plan-generate.md:50` asks only on a plan with no source design; a designed plan cites its design in the first `Alternative Approaches & Recommendations` entry. Today both lines read "a source design … settles it" (`:77` "unless a source design or owner decision settles it"; `:50` "Cite the design or earlier owner choice that settles … **If** none does"), so a design silent on the alternative (any design written before this change, or one whose Grill found no smaller change) leaves the question open and the owner is asked to undo a designed approach at Gate 1. This breaks the plan's Success Criteria ("A plan with a design follows and cites that design") and Process Sketch ("WHEN an owner has already decided or a design exists → THEN the next phase cites and carries that answer instead of reopening it"). The two `[smallest-change]` store lines in `.bkit/instructions.md` and every host mirror match.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the smaller-alternative checks skip every plan that has a source design` fails because neither the `bkit-plan-review-1.md` line containing "smaller alternative" nor the `bkit-plan-generate.md` `**Smallest alternative:**` bullet exempts a plan on the existence of a source design (no "source design exists" or "no source design" condition); each makes the design exemption depend on the design settling the choice. The existing `the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked` passes on both wordings, because it only matches `/source design/i`.

<!-- bkit:task 14 end -->
<!-- bkit:task 15 start -->

- [x] **TASK 15:** A plan's webhook signature check or rate limit is not a `Success Criteria` row, so `@bkit-plan-review-1` raises dropping it as a smaller alternative under `CRITICAL`; `@bkit-plan-update` asks it with the cut recommended and assumed by default, and an unanswered or headless plan builds without the safeguard
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-plan-review-1.md:77` · **Round:** 2
  - **DONE WHEN:** The smaller-alternative line at `.bkit/core/prompts/bkit-plan-review-1.md:77` never offers an alternative that leaves out a safeguard, test or observability part. This matches the design reviewer's "never for a safeguard, test or observability part" (`.bkit/core/prompts/bkit-design-review-1.md:77`) and the plan's Edge Case "A smaller fix drops required behavior, tests, safeguards or observability → Reject it as an approach that fails the approved outcomes". The question the line asks carries `Default if unanswered: the plan as written`, the way the Grill's `Q1` defaults to the issue as written (`.bkit/core/workflows/bkit-design.md:277`), so no headless run and no unanswered plan assumes the cut. Today the line carries neither. `Success Criteria` rows name outcomes, while safeguards usually sit in `Security & Privacy` or `Edge Cases`, so an alternative without them can "meet every `Success Criteria` row". The shared **Open questions** rule (`bkit-plan-review-1.md:37`, `bkit-plan-update.md:40`) then lets the reviewer recommend that smaller option with `Default if unanswered: the plan assumes A`, and `bkit-plan-update` step 7 applies every `CRITICAL` item. The plan's Security & Privacy line says the change must not "let an agent weaken approved scope or safeguards". The `[smallest-change]` store line for `bkit-plan-review-1` in `.bkit/instructions.md` and every host mirror match.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions-coverage.test.ts` `every smallest-change CRITICAL line exempts a safeguard, test or observability part` fails on the `[smallest-change]` store line for `bkit-plan-review-1`, which names no safeguard, test or observability exemption; the `bkit-design-review-1` line passes. Derive the lines with the existing `criticalLines()` helper, not a hand-written list.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the plan reviewer's smaller-alternative question defaults to the plan as written` fails because the `smaller alternative` line in `.bkit/core/prompts/bkit-plan-review-1.md` has no `Default if unanswered:` naming the plan as written.

<!-- bkit:task 15 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 1 findings

<!-- bkit:task 16 start -->

- [x] **TASK 16:** An unattended design gets a necessity caveat on a part no `Success Criteria` row names; `@bkit-design-update` writes the question with the reviewer's cut as its `Default if unanswered`, the plan follows the design and assumes the cut, and the build drops behaviour the issue asked for with no owner answer
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-design-review-1.md:77` · **Round:** 1
  - **DONE WHEN:** The necessity caveat line at `.bkit/core/prompts/bkit-design-review-1.md:77` names `Default if unanswered: the design as written`, the way `.bkit/core/prompts/bkit-plan-review-1.md:77` names `the plan as written` and the Grill's `Q1` (`.bkit/core/workflows/bkit-design.md:277`) names `the issue as written`. The `Smallest alternative` question at `.bkit/core/prompts/bkit-plan-generate.md:50` names `Default if unanswered: the plan as written` too: `bkit-plan-review-1.md:77` skips a choice "that section already asks", so its pinned default never reaches a question the generator asked first. Path today: `bkit-design-update.md:81` (step 10) asks only for "a `Default if unanswered`", and the shared question form makes it `the design assumes A` with A the recommended option, which for a necessity caveat is the cut. `bkit-plan-generate.md:48` carries the design's options and recommendation with `the plan assumes A`. `bkit-plan-review-1.md:77` stays silent because a source design exists. Decision `909-plan-review-reminders-not-a-stop` means no workflow point waits for the owner's Gate 1 answer. The result breaks the plan's Edge Case "Suggest, never decide … no agent cuts scope by itself" and its Security & Privacy line ("[not] let an agent weaken approved scope"). Task 7 requires the design to keep the part "until the owner answers", but its test checks only the routing. The two `[smallest-change]` store lines in `.bkit/instructions.md` (`:12252`, `:12344`) and every host mirror match.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions-coverage.test.ts` `every smallest-change owner question defaults to the work as written` fails on the `[smallest-change]` store lines for `bkit-design-review-1` (`.bkit/instructions.md:12252`) and `bkit-plan-generate` (`:12344`). Both say "ask in" an Open Questions section, and neither carries a `Default if unanswered:` that names the work as written; the `bkit-plan-review-1` line (`:12397`) passes. Derive the checked lines from every `[smallest-change]` line that contains "ask in", not from a hand-written list.

<!-- bkit:task 16 end -->
<!-- bkit:task 17 start -->

- [x] **TASK 17:** An owner's Task issue offers a `Smallest fix` that "leaves out" the webhook signature check; on `/bkit-build`, `@bkit-build-plan-convert` decides by itself "whether the plan takes it", and the unattended build ships without the check
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-convert.md:73` · **Round:** 1
  - **DONE WHEN:** The convert line at `.bkit/core/prompts/bkit-build-plan-convert.md:73` records an input's `Smallest fix` as a suggestion: the plan takes the issue as written unless a recorded owner choice picked the smaller fix, and never takes a smaller fix that leaves out a safeguard, test or observability part. The `**Smallest alternative:**` bullet at `.bkit/core/prompts/bkit-plan-generate.md:50` carries the same safeguard, test and observability exemption, and its question carries `Default if unanswered: the plan as written`, as `bkit-plan-review-1.md:77` already does. Today the forms ask the filer what the smallest fix "leaves out" (`.bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml:121`). The convert line lets the agent decide adoption with no default and no exemption. Convert carries no `Smallest change` rule ("the owner decides"). `/bkit-build` goes from Step 4 to Step 5 with no owner gate after convert (`.bkit/core/workflows/bkit-build.md:626-638`). The only backstop, "carry over every end state and test ... never weaken them" (`bkit-build-plan-convert.md:74`), does not cover a safeguard the issue names only in its tasks or edge cases. The build challengers then judge against a plan that no longer names the check. This breaks the plan's Edge Cases "Suggest, never decide ... no agent cuts scope by itself" and "A smaller fix drops required behavior, tests, safeguards or observability → Reject it", and its Security & Privacy line "[not] let an agent weaken approved scope or safeguards". The `.bkit/instructions.md` lines for both prompts and every host mirror match.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the converter takes a smallest fix only by owner choice and never one that leaves out a safeguard` fails because the `Smallest fix` line in `.bkit/core/prompts/bkit-build-plan-convert.md` says "with whether the plan takes it" and names neither "the issue as written" nor a safeguard, test or observability exemption.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the plan generator's smallest-alternative question keeps safeguards and defaults to the plan as written` fails because the `**Smallest alternative:**` bullet in `.bkit/core/prompts/bkit-plan-generate.md` names no safeguard exemption and no `Default if unanswered:`.

<!-- bkit:task 17 end -->
<!-- bkit:task 18 start -->

- [x] **TASK 18:** A consumer's library diff adds an exported query helper with SQL injection and no caller inside the repo; the security challenger reads "no real path produces its input in the code the diff leaves" as true, rates it `LOW`, and the published package ships it as a `low-severity` deferral
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-challenge-2.md:88` · **Round:** 1
  - **DONE WHEN:** The shared `challenge-low-no-real-path` clause (`.bkit/instructions.md` § Clauses, carried at `bkit-build-challenge-2.md:88` and in `bkit-build-challenge-1.md`) counts every entry point the diff ships as a real path. That includes a public export of a published package, a route, a CLI flag, a message or webhook handler, and any input that code outside the repo supplies. Today the clause limits paths to "the code the diff leaves". The callers of a library's public API live outside the repo, so the clause's first half rates the finding `LOW` before its "untrusted-input path, even unobserved" half applies. A `LOW` finding becomes a deferral row, never a fix task (`.bkit/core/workflows/bkit-build.md:1163`), and the next diff that only calls the helper does not show the helper itself. bkit is stack-agnostic, so a consumer that publishes a library or SDK loses its main attack surface from the security challenge. The plan's Security & Privacy section says "A code-reading discovery can have a real exploitable path even without a recorded incident; classify the path, not the discovery method", and its Architecture entry for `bkit-build-challenge-2.md` counts "untrusted external input" as a real path. The existing test `bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause` and every host mirror match the new wording.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions-coverage.test.ts` `the challenger LOW clause counts a shipped entry point as a real path` fails because the `challenge-low-no-real-path` clause text in `.bkit/instructions.md` names no public export, entry point or caller outside the repo.

<!-- bkit:task 18 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Challenge round 2 findings

<!-- bkit:task 19 start -->

- [x] **TASK 19:** A headless design run (`GRILL_ASK` = false, a `bkit-cloud.yml` dispatch) or an owner "stop" records each unanswered Grill question as its literal `Default if unanswered` text, `the design assumes A`; the option text lives in no artifact, so `design-grill-{RUN}.md`, its `decision-answer` row and the summary line `the design assumes the design assumes A` no longer say what was assumed for the owner
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-design.md:319` · **Round:** 2
  - **DONE WHEN:** Step 3 sub-step 5 records an unanswered question under `Assumed, not confirmed` as the option text its `Default if unanswered` names (`- Q2 Storage: keep one JSONL file per export`; the smaller-change `Q1` as `the issue as written`), never the default's own wording. Today the line reads "Unanswered at stop → `Assumed, not confirmed` (`Default if unanswered`)", and the step 2 format makes every other default `Default if unanswered: the design assumes A`. The grill file keeps only `- Q{n} {title}: {answer}` lines, not the lettered options, so a literal `A` cannot be resolved later. The engine already expects option text: `assumedGrillLines` (`.bkit/core/engine/commands/workflow/decisions.ts:398`) copies the answer into `chose`, and `choiceLine` (`.bkit/core/engine/commands/workflow/summary.ts:563`) renders it as `the design assumes {chose}`; `summary.test.ts` `renders a grill row as the design assumes` pins `chose` = `keep one JSONL file per export`. In a headless run every question takes this route, so the design and ship `Decisions Taken Without You` sections, the owner's only view of what an unattended run assumed, lose every answer. `decisions record --from-grill` refuses, with exit 2 naming the line, an assumed answer that is only an option letter or starts with `the design assumes`. The `.bkit/core/.bkit/workflows.md` Step 3 row ("with its `Default if unanswered`"), `.bkit/core/.bkit/cloud.md:35` (a dispatched `design` still "records each recommended answer as `Assumed, not confirmed`", so for the smaller-change `Q1` it names the scope cut, not the issue as written), the `bkit-design` store lines in `.bkit/instructions.md`, `bkit-design.none.txt` and every host copy match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `--from-grill refuses an assumed answer that only repeats the default's option letter` fails because `assumedGrillLines` accepts `- Q2 Storage: the design assumes A`, the command exits 0 and writes a `decision-answer` row with `chose` = `the design assumes A`.

<!-- bkit:task 19 end -->
<!-- bkit:task 20 start -->

- [x] **TASK 20:** The design Grill's new `Q1` offers and recommends a smaller change that leaves out a webhook signature check; the owner replies "yes" to take every recommendation, and the design, plan and build drop the check with no reviewer raising it
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-design.md:277` · **Round:** 2
  - **DONE WHEN:** The smaller-change `Q1` bullet at `.bkit/core/workflows/bkit-design.md:277` never offers or recommends an option that leaves out a safeguard, test or observability part. That matches the four other smallest-change lines: `bkit-design-review-1.md:77` ("never for a safeguard, test or observability part"), `bkit-plan-review-1.md:77`, `bkit-plan-generate.md:50` and `bkit-build-plan-convert.md:73`. Today the bullet only says "each option naming what it leaves out" and pins the default. Each Grill turn ends with `Reply with a letter per question, or "yes" to take every recommendation.` (`bkit-design.md:285`), so one word settles `Q1` together with the rest of the batch. A `Settled` answer binds the design ("the design follows it", `:314`). The guard is then absent from the design, so the `bkit-design-review-1` exemption, which covers only parts the design has, never sees it. `bkit-plan-review-1.md:77` skips every plan with a source design, and `bkit-plan-generate.md:50` cites the design. The issue's `Smallest fix` field feeds this question, and any filer writes that field. This breaks the plan's Edge Case "A smaller fix drops required behavior, tests, safeguards or observability → Reject it as an approach that fails the approved outcomes" and its Security & Privacy line "[not] let an agent weaken approved scope or safeguards". The `[smallest-change]` store line for `bkit-design` (`.bkit/instructions.md:11304`), the `.bkit/core/.bkit/workflows.md` Step 3 row, `bkit-design.none.txt` and every host copy match.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `the Grill's smaller-change question never offers a cut of a safeguard, test or observability part` fails because the `Q1` bullet sliced from "a smaller change than the issue as written" to "For each question:" in Step 3 of `bkit-design.md` names no safeguard, test or observability exemption.
    - `.bkit/core/engine/tools/instructions-coverage.test.ts` `every smallest-change line that offers a smaller option keeps safeguards, tests and observability` fails on the `bkit-design` `[smallest-change]` store line, the only one of the four `[smallest-change]` lines with no safeguard, test or observability exemption; the test derives the lines from the store's `[smallest-change]` tag, not from a hand-written list.

<!-- bkit:task 20 end -->
<!-- bkit:task 21 start -->

- [x] **TASK 21:** A build agent adds a dependency that nothing imports yet, or commits a live key in an unused fixture; the security challenger finds no real path that produces the finding's input, rates it `LOW`, and the build defers it while every `pnpm install` runs the install script or the push publishes the key
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-challenge-2.md:88` · **Round:** 2
  - **DONE WHEN:** The shared `challenge-low-no-real-path` clause (`.bkit/instructions.md:3978`, carried at `bkit-build-challenge-2.md:88` and `bkit-build-challenge-1.md:84`) applies the `LOW` rating only to a finding that an input triggers. It states that a finding with no input keeps its `severity` whether or not code reaches it: a secret or personal data committed to the repo, a new dependency's install script, and a change to a gate, permission or policy configuration. Today the clause reads "Rate a finding `LOW` when no real path produces its input in the code the diff leaves", and its exceptions name only input paths ("accidental, attacker-triggered or untrusted-input path") and the callers of a public export. The security challenger's own vectors include findings with no input: "Secrets: hardcoded keys or tokens, and secrets in logs, errors or the repo" (`bkit-build-challenge-2.md:72`) and "Supply chain: each new dependency's CVEs, maintainers' trustworthiness and install scripts" (`:75`). An install script runs on every install with no import. A committed secret is public once pushed, however much code reads it (`docs/security.md` § Public repo content: "Everything committed is public, including history"). A `LOW` finding becomes a deferral row, never a fix task (`.bkit/core/workflows/bkit-build.md:1163`). An agent that leaves behind a dependency it no longer uses, or adds a hallucinated package name, is an honest-mistake path. The plan's Security & Privacy section says "The challenger change preserves current security controls and the existing threat model". Every host mirror matches.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions-coverage.test.ts` `the challenger LOW clause keeps a finding with no input at its severity` fails because the `challenge-low-no-real-path` clause text in `.bkit/instructions.md` names no committed secret, install script or other finding that needs no input.

<!-- bkit:task 21 end -->
<!-- bkit:group 6 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** No new file or duplicate question owner was introduced.
- [ ] **Extensions landed:** Each EXTEND row landed in its named existing artifact.
- [ ] **No gate weakened:** Required behavior, tests, safeguards and observability remain intact.
- [ ] **Red before code:** All tasks retain their documentation/configuration reason for `n/a`; no regenerated baseline is presented as a red test.
- [ ] **Tests unchanged:** Existing assertions are preserved or fixed for the scoped contract, without prose-pinning additions.
- [ ] **Unproven tests:** No owner test exception was invented.
- [ ] **Gate 2 — Verified:** Every applicable item is checked in the build phase.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** Each row's contract and validation is in its task's DONE WHEN.
- [ ] **Sweep existing tests:** Repair any test broken by these scoped source changes.
- [ ] **Sweep new tests:** Verify that the six-form Unit regression fails on the baseline forms and passes after the two fields are added. Confirm that the existing heading, required-field and reference assertions still pass.
- [ ] **Verify observability:** No new logging path was added, and existing observability requirements remain intact.
- [ ] **Update documentation:** Source catalogues, registry and generated copies agree.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** The Documentation Updates rows are complete.
- [ ] **Docs index accurate:** Existing indexed homes still cover the changed artifacts.
- [ ] **Gate 3 — Verified:** Every applicable item is checked in the build phase.

## Verification Plan

These checks are advisory for the build phase. The runbook's DONE WHEN fields carry the required completion conditions; an unticked verification box adds no separate approval or landing gate.

### Automated Tests

- [ ] **Instruction integrity:** Run the existing instruction-source, coverage and corpus suites and inspect sync output. Registered labels, carriers, clauses and catalogue descriptions must agree without pinning agent-only explanatory sentences.
- [ ] **Template and form integrity:** Run existing template-content and template-shape audits plus YAML parsing and formatting for both form sets; confirm both approved fields and existing required fields are present.
- [ ] **Rendering:** Run the existing host and tracker-render suites, refreshing only expected generated baselines. Check the changed instructions in Claude, Codex, Cursor, OpenCode and Antigravity outputs.
- [ ] **Real-filesystem delivery:** Run the existing core/module Integration suites and inspect a fresh scratch consumer installed from the built CLI. Verify actual rule, workflow, prompt and plan/audit template bytes and preservation of adopted form copies; a successful exit alone is insufficient.
- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration`, `pnpm build` and `bkit check` pass under the existing gate policy, as required by the runbook. No CI workflow change or new lane is required.
- [ ] **Build Configuration:** No new test files or production modules are added; existing TypeScript exclusions and test discovery remain in force.
- [ ] **Test Synchronization:** No UI/E2E, database, external-service or model trial is introduced. The nine recorded cases remain evidence rather than a new benchmark.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** Build-phase outputs support the applicable Automated Tests checks, including the actual on-disk consumer footprint. A green checker does not establish model judgment or a measured effectiveness claim.

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** These are source and artifact inspections, not a new model trial. Unticked boxes block neither plan approval nor landing.

- [ ] **Step 1:** Trace the seven owner-selected rows to the rule, intake/conversion, design, plan and build sources. Confirm row 6 stops at the documented handoff to the separate manager issue.
- [ ] **Step 2:** Read the first alternatives entry and the conversion, generation and review contracts. Confirm an undecided smaller choice reaches the existing owner question once, while a prior owner answer or design remains cited and carried forward.
- [ ] **Step 3:** Read the two challengers' classification alongside the nine recorded cases and the justified-complexity controls. Confirm that a real current input path and a previously observed incident remain distinct, and that required behavior, tests, safeguards and observability survive the simplicity check.
