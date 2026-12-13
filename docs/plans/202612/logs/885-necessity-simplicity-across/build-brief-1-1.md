# Brief: group 1 — Carry the approved question through existing handoffs

Plan: Necessity and simplicity across design and review Implementation Plan

## Why and what

### Context & Goals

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

### Narrative

Ask “What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?” when writing or reviewing work. Judge the number of moving parts in the finished system and present the trade-offs to the owner for a decision. [Owner’s scope decision, 25 November](https://github.com/cbartens/bkit/issues/885#issuecomment-7154617094)

### Success Criteria

- [ ] One rule in `.agents/rules.md` § Basic Principles owns the question. The issue-shape guide, issue forms and issue audit call for a “Smallest fix” line and a line distinguishing a problem seen on a real run from one found by reading code. When a plan comes directly from an issue, `@bkit-build-plan-convert` carries the smallest fix into the plan.
- [ ] In the existing design Grill, a smaller fix becomes the first question for the owner to choose between it and the issue as written. In design review, `@bkit-design-review-1` raises a caveat for a part that serves no success criterion or guards a case nobody has seen.
- [ ] Both build challengers rate a finding `LOW` when no real path produces its input today. The existing handling of `LOW` findings applies.
- [ ] For a plan without a design, the first entry in `Alternative Approaches & Recommendations` names the smallest approach, what it leaves out, what it gives up and whether the plan takes it. If the plan goes larger without a prior owner decision, `@bkit-plan-generate` puts the choice in `Open Questions & Assumptions`. If `@bkit-plan-review-1` finds a smaller alternative that meets every success criterion, it raises a finding. A plan with a design follows and cites that design.

### Out of Scope

The source has no separate Out of Scope heading. The following sentences are copied from its Scope and evidence section; the 25 November decision supplies the same boundaries.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Row 6 belongs to the manager’s opening round and pre-landing review, where the manager puts a smaller fix in the owner’s question batch. | Exempt — the owner assigned its implementation separately; rows 1–5 and 7 can deliver their outcomes without it. | #1073, cross-linked to #260. Deferral key `885-oos-manager-row-six`. |
| The proposed measured trial, new reviewer, withdrawn synthesis edits, changes to code-writing agents and additional reuse checks are outside this issue. | Exempt — the owner chose the existing nine cases as evidence and existing review/authoring roles. | Measurement in #43; withdrawn synthesis in #445; any new reviewer, writer change or reuse expansion needs separate owner scope. Deferral key `885-oos-trial-reviewer-synthesis-writers-reuse`. |
| Line-count targets, automatic deletion, weaker gates and blanket bans on abstractions remain outside scope. | Exempt — these change the owner's chosen quality constraints rather than deliver the approved question and handoffs. | Separate owner proposal if ever requested; preserve required behavior, tests, safeguards and observability here. Deferral key `885-oos-line-targets-deletion-gates-abstractions`. |

No required work is parked. The manager handoff is documented here and in the intake contract; this plan does not implement the manager's workflow.

## Where it fits

- Group 1: Carry the approved question through existing handoffs — this group
  - TASK 1: Establish the canonical question and its shared carriers — open
  - TASK 2: Carry smallest-fix and discovery evidence from intake into direct conversion — open
  - TASK 3: Put the undecided smaller choice first in design and review unsupported parts — open
  - TASK 4: Close the no-design planning gap and retain decisions through review — open
  - TASK 5: Apply real-path classification and deliver synchronized contracts on all hosts — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Establish the canonical question and its shared carriers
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

- [ ] **TASK 2:** Carry smallest-fix and discovery evidence from intake into direct conversion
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

- [ ] **TASK 3:** Put the undecided smaller choice first in design and review unsupported parts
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

- [ ] **TASK 4:** Close the no-design planning gap and retain decisions through review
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

- [ ] **TASK 5:** Apply real-path classification and deliver synchronized contracts on all hosts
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

Reuse Inventory rows left out: 23; Architecture entries left out: 23 — read them in docs/plans/202612/885-necessity-simplicity-across-plan.md § Reuse Inventory and § Architecture & Component Changes.

## Deviations

Stop at the Step 16 held close.
