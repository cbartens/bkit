# Brief: group 4 — Challenge round 2 findings (tests)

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

- Group 1: Carry the approved question through existing handoffs — done
  - TASK 1: Establish the canonical question and its shared carriers — done
  - TASK 2: Carry smallest-fix and discovery evidence from intake into direct conversion — done
  - TASK 3: Put the undecided smaller choice first in design and review unsupported parts — done
  - TASK 4: Close the no-design planning gap and retain decisions through review — done
  - TASK 5: Apply real-path classification and deliver synchronized contracts on all hosts — done
- Group 2: Challenge round 1 findings — done
  - TASK 6: A design with a rate limit or input check for an attack nobody has seen gets a necessity caveat under `CRITICAL`, and `@bkit-design-update` (step 5, "Apply every `CRITICAL` item") deletes the guard with no owner choice, or refuses and FAILs the design run — done
  - TASK 7: A consumer design's safeguard against an attack nobody has seen yet (rate limit, webhook signature check, replay guard) is flagged as a necessity caveat under `CRITICAL`, and `@bkit-design-update` deletes it with no owner question — done
  - TASK 8: A headless design run (`GRILL_ASK` = false, a `bkit-cloud.yml` dispatch) or an owner who answers "stop" leaves the new smaller-change `Q1` unanswered, the Grill takes its recommended smaller change as given, and the design is built on a cut scope no owner chose — done
  - TASK 9: A no-design plan that goes larger already asks the smaller choice in `Open Questions & Assumptions` (generator rule `Smallest alternative`), yet `@bkit-plan-review-1` still raises it as `CRITICAL` because an open question is not a rejection, so `@bkit-plan-update` asks the owner a second time; a designed plan whose design never named the alternative gets its settled approach reopened the same way — gaps carried by task 12 — done
  - TASK 10: A diff adds an unauthenticated route or an injectable helper that no deployed caller reaches yet; the security challenger reads "no real path produces its input today" as true, rates the finding `LOW`, and the build defers it instead of fixing it — done
- Group 3: Group 2 verify decision fixes — done
  - TASK 11: Task 10's planned test still requires a clause whose carriers line names `bkit-build-challenge-2` alone, but the security real-path wording now lives in the shared `challenge-low-no-real-path` clause (carriers `bkit-build-challenge-*`), because a one-carrier clause fails the store's cut-off test; the planned test stays red — done
  - TASK 12: `bkit-plan-review-1` still re-raises, as `CRITICAL`, a smaller-change choice the plan generator already asks in `Open Questions & Assumptions`, because its exemption covers a choice that section "already settles", and an open question is not settled; the owner is asked twice — done
- Group 4: Challenge round 2 findings — this group
  - TASK 13: A headless design run (`GRILL_ASK` = false, a `bkit-cloud.yml` dispatch) or an owner "stop" leaves the smaller-change `Q1` unanswered, and Step 3 still records it under `Assumed, not confirmed` with its recommended answer (the smaller change), so `decisions record --from-grill` writes the scope cut as a `decision-answer` row and the unreviewed draft scenario is built on it — open
  - TASK 14: A plan built from a design that never discussed a smaller alternative gets that design's approach reopened: `@bkit-plan-generate` asks it in `Open Questions & Assumptions` and `@bkit-plan-review-1` raises it as `CRITICAL`, because both exempt a design only when it "settles" the alternative, not when it exists; the passing task 12 test cannot tell the two apart — open
  - TASK 15: A plan's webhook signature check or rate limit is not a `Success Criteria` row, so `@bkit-plan-review-1` raises dropping it as a smaller alternative under `CRITICAL`; `@bkit-plan-update` asks it with the cut recommended and assumed by default, and an unanswered or headless plan builds without the safeguard — open

## The work

<!-- bkit:task 13 start -->
- [ ] **TASK 13:** A headless design run (`GRILL_ASK` = false, a `bkit-cloud.yml` dispatch) or an owner "stop" leaves the smaller-change `Q1` unanswered, and Step 3 still records it under `Assumed, not confirmed` with its recommended answer (the smaller change), so `decisions record --from-grill` writes the scope cut as a `decision-answer` row and the unreviewed draft scenario is built on it
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-design.md:319` · **Round:** 2
  - **DONE WHEN:** Step 3 records every unanswered question with its `Default if unanswered`, not its `Recommended` answer. Sub-step 1's headless walk (`bkit-design.md:265`, "Take each recommended answer as given") takes each question's default, sub-step 5 (`:319`, "Unanswered at stop → `Assumed, not confirmed`, with the recommended answer") records the default, and the unreviewed-draft label (`:329`, "built from the issue and the recommended answers") names the defaults. The smaller-change `Q1` (`:277`, `Default if unanswered: the issue as written`) then lands as the issue as written in `design-grill-{RUN}.md`, in its `decision-answer` row (`.bkit/core/engine/commands/workflow/decisions.ts:630`, one row per assumed answer) and in the draft, as the plan's Edge Case "Suggest, never decide … no agent cuts scope by itself" and task 8's DONE WHEN ("record the larger scope as `Assumed, not confirmed` and never assume the cut") require. Every other question's default is its recommended option (`the design assumes A`), so their records do not change. The `.bkit/core/.bkit/workflows.md` Step 3 row ("the tree is walked taking each recommended answer as given"), the `.bkit/instructions.md` `bkit-design` store lines, `bkit-design.none.txt` and every host copy match.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `the Grill records an unanswered question with its Default if unanswered` fails because, in the `Step 3 — Grill` section, the `Unanswered at stop` line records "the recommended answer" and the headless walk line takes "each recommended answer as given", so neither names `Default if unanswered` and the smaller-change `Q1` is recorded as its recommendation instead of the issue as written.
<!-- bkit:task 13 end -->

<!-- bkit:task 14 start -->
- [ ] **TASK 14:** A plan built from a design that never discussed a smaller alternative gets that design's approach reopened: `@bkit-plan-generate` asks it in `Open Questions & Assumptions` and `@bkit-plan-review-1` raises it as `CRITICAL`, because both exempt a design only when it "settles" the alternative, not when it exists; the passing task 12 test cannot tell the two apart
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-plan-review-1.md:77` · **Round:** 2
  - **DONE WHEN:** The smaller-alternative line at `bkit-plan-review-1.md:77` fires only when no source design exists, no owner decision settles the choice and `Open Questions & Assumptions` does not already ask it, the wording task 12's DONE WHEN gives ("unless a source design exists, an owner decision settles it or that section already asks it"). The `Smallest alternative` clause at `bkit-plan-generate.md:50` asks only on a plan with no source design; a designed plan cites its design in the first `Alternative Approaches & Recommendations` entry. Today both lines read "a source design … settles it" (`:77` "unless a source design or owner decision settles it"; `:50` "Cite the design or earlier owner choice that settles … **If** none does"), so a design silent on the alternative (any design written before this change, or one whose Grill found no smaller change) leaves the question open and the owner is asked to undo a designed approach at Gate 1. This breaks the plan's Success Criteria ("A plan with a design follows and cites that design") and Process Sketch ("WHEN an owner has already decided or a design exists → THEN the next phase cites and carries that answer instead of reopening it"). The two `[smallest-change]` store lines in `.bkit/instructions.md` and every host mirror match.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the smaller-alternative checks skip every plan that has a source design` fails because neither the `bkit-plan-review-1.md` line containing "smaller alternative" nor the `bkit-plan-generate.md` `**Smallest alternative:**` bullet exempts a plan on the existence of a source design (no "source design exists" or "no source design" condition); each makes the design exemption depend on the design settling the choice. The existing `the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked` passes on both wordings, because it only matches `/source design/i`.
<!-- bkit:task 14 end -->

<!-- bkit:task 15 start -->
- [ ] **TASK 15:** A plan's webhook signature check or rate limit is not a `Success Criteria` row, so `@bkit-plan-review-1` raises dropping it as a smaller alternative under `CRITICAL`; `@bkit-plan-update` asks it with the cut recommended and assumed by default, and an unanswered or headless plan builds without the safeguard
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-plan-review-1.md:77` · **Round:** 2
  - **DONE WHEN:** The smaller-alternative line at `.bkit/core/prompts/bkit-plan-review-1.md:77` never offers an alternative that leaves out a safeguard, test or observability part. This matches the design reviewer's "never for a safeguard, test or observability part" (`.bkit/core/prompts/bkit-design-review-1.md:77`) and the plan's Edge Case "A smaller fix drops required behavior, tests, safeguards or observability → Reject it as an approach that fails the approved outcomes". The question the line asks carries `Default if unanswered: the plan as written`, the way the Grill's `Q1` defaults to the issue as written (`.bkit/core/workflows/bkit-design.md:277`), so no headless run and no unanswered plan assumes the cut. Today the line carries neither. `Success Criteria` rows name outcomes, while safeguards usually sit in `Security & Privacy` or `Edge Cases`, so an alternative without them can "meet every `Success Criteria` row". The shared **Open questions** rule (`bkit-plan-review-1.md:37`, `bkit-plan-update.md:40`) then lets the reviewer recommend that smaller option with `Default if unanswered: the plan assumes A`, and `bkit-plan-update` step 7 applies every `CRITICAL` item. The plan's Security & Privacy line says the change must not "let an agent weaken approved scope or safeguards". The `[smallest-change]` store line for `bkit-plan-review-1` in `.bkit/instructions.md` and every host mirror match.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions-coverage.test.ts` `every smallest-change CRITICAL line exempts a safeguard, test or observability part` fails on the `[smallest-change]` store line for `bkit-plan-review-1`, which names no safeguard, test or observability exemption; the `bkit-design-review-1` line passes. Derive the lines with the existing `criticalLines()` helper, not a hand-written list.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the plan reviewer's smaller-alternative question defaults to the plan as written` fails because the `smaller alternative` line in `.bkit/core/prompts/bkit-plan-review-1.md` has no `Default if unanswered:` naming the plan as written.
<!-- bkit:task 15 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The approved question has one rule home, and the instruction registry distributes the required rule without divergent copies. | Static | `.bkit/core/engine/tools/instructions-sources.test.ts`, `.bkit/core/engine/tools/instructions-coverage.test.ts` | 1 |
| A direct issue-to-plan conversion preserves smallest-fix evidence and the existing plan output contract; registry checks validate its registered carriers, and source inspection traces the two fields from the issue-shape guide and audit through new-plan and refresh routes. | Static | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 2 |
| The existing design Grill asks an undecided smaller-fix choice first and preserves an existing owner decision; registry checks validate its registered instructions, and source inspection covers the interview routes. | Static | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 3 |
| The first design reviewer raises a caveat for a part without a success criterion or an unseen guarded case; registry checks validate its registered carriers, and source inspection covers the caveat and verdict contract. | Static | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 3 |
| A plan with no design records the smallest approach first, including omissions, trade-offs and adoption; an undecided larger choice uses existing open questions. Registry checks validate the instructions, and source inspection covers the template and generator. | Static | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 4 |
| A plan reviewer raises a finding for a smaller alternative meeting every success criterion, while a designed plan follows and cites the design; registry checks validate its carriers, and source inspection covers both outcomes. | Static | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 4 |
| Both challengers rate an input with no current real path LOW, while a code-reading finding with a real path retains the applicable severity; registry checks validate the shared contract, and source inspection covers classification and existing LOW routing. | Static | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 5 |
| All changed contracts retain required behavior, tests, safeguards, observability, existing approval points and the separate manager ownership; registry checks validate coverage, and the owning task records the cross-source inspection. | Static | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 5 |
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

## Deviations

Stop at the Step 16 held close.
