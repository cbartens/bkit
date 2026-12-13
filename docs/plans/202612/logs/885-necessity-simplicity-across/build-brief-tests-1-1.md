# Brief: group 1 — Carry the approved question through existing handoffs (tests)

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
  - TASK 1: Establish the canonical question and its shared carriers — done
  - TASK 2: Carry smallest-fix and discovery evidence from intake into direct conversion — open
  - TASK 3: Put the undecided smaller choice first in design and review unsupported parts — done
  - TASK 4: Close the no-design planning gap and retain decisions through review — done
  - TASK 5: Apply real-path classification and deliver synchronized contracts on all hosts — done

## The work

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

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Each of the three shipped and three adopted forms exposes both Smallest fix and a field distinguishing a real-run observation from a code-reading finding. Existing headings, required fields and references remain intact. | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 2 |

## Deviations

Stop at the Step 16 held close.
