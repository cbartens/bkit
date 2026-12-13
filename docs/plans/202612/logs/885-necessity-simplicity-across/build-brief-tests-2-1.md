# Brief: group 2 — Challenge round 1 findings (tests)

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
- Group 2: Challenge round 1 findings — this group
  - TASK 6: A design with a rate limit or input check for an attack nobody has seen gets a necessity caveat under `CRITICAL`, and `@bkit-design-update` (step 5, "Apply every `CRITICAL` item") deletes the guard with no owner choice, or refuses and FAILs the design run — open
  - TASK 7: A consumer design's safeguard against an attack nobody has seen yet (rate limit, webhook signature check, replay guard) is flagged as a necessity caveat under `CRITICAL`, and `@bkit-design-update` deletes it with no owner question — open
  - TASK 8: A headless design run (`GRILL_ASK` = false, a `bkit-cloud.yml` dispatch) or an owner who answers "stop" leaves the new smaller-change `Q1` unanswered, the Grill takes its recommended smaller change as given, and the design is built on a cut scope no owner chose — open
  - TASK 9: A no-design plan that goes larger already asks the smaller choice in `Open Questions & Assumptions` (generator rule `Smallest alternative`), yet `@bkit-plan-review-1` still raises it as `CRITICAL` because an open question is not a rejection, so `@bkit-plan-update` asks the owner a second time; a designed plan whose design never named the alternative gets its settled approach reopened the same way — open
  - TASK 10: A diff adds an unauthenticated route or an injectable helper that no deployed caller reaches yet; the security challenger reads "no real path produces its input today" as true, rates the finding `LOW`, and the build defers it instead of fixing it — open

## The work

<!-- bkit:task 6 start -->
- [ ] **TASK 6:** A design with a rate limit or input check for an attack nobody has seen gets a necessity caveat under `CRITICAL`, and `@bkit-design-update` (step 5, "Apply every `CRITICAL` item") deletes the guard with no owner choice, or refuses and FAILs the design run
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-design-review-1.md:77` · **Round:** 1
  - **DONE WHEN:** The necessity caveat in `bkit-design-review-1` step 8 routes to an owner question in the design's `Risks & Open Questions`, the same way `bkit-plan-review-1:77` routes its smaller alternative to `Open Questions & Assumptions`, so `bkit-design-update` step 5 applies it by asking, never by deleting the part. The caveat also treats a case an accident, untrusted input or an attacker can reach as seen, and never flags a safeguard, test or observability part as unneeded, matching the challenger clause `challenge-low-no-real-path` and the plan's Edge Case "A smaller fix drops required behavior, tests, safeguards or observability → Reject it". Today the manager row (status.jsonl line 84, item 4) cut ", keeping it is the owner's call" from this line, so nothing tells the updater the choice is the owner's. The `.bkit/instructions.md` `[smallest-change]` line for `bkit-design-review-1` and every host mirror match.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions-coverage.test.ts` `every smallest-change CRITICAL line routes the choice to an owner question` fails on the `[smallest-change]` store line for `bkit-design-review-1`, which records a `CRITICAL` necessity caveat and names no `Open Questions` route, while the `bkit-plan-review-1` line passes; the test derives the lines from the store's `[smallest-change]` tag rather than a hand-written list.
<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->
- [ ] **TASK 7:** A consumer design's safeguard against an attack nobody has seen yet (rate limit, webhook signature check, replay guard) is flagged as a necessity caveat under `CRITICAL`, and `@bkit-design-update` deletes it with no owner question
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-design-review-1.md:77` · **Round:** 1
  - **DONE WHEN:** The necessity caveat at `.bkit/core/prompts/bkit-design-review-1.md:77` is raised as an owner question in the design's `Risks & Open Questions` (the routing `bkit-plan-review-1.md:77` already uses), not as a `CRITICAL` item to apply. `bkit-design-update` step 5 ("Apply every `CRITICAL` item", `.bkit/core/prompts/bkit-design-update.md:66`) then keeps the guarded part verbatim until the owner answers. Path today: `bkit-design.md` Step 6 routes `CONCERNS` straight to Step 8 with no owner pause. The design-update agent applies the caveat. The plan "follows and cites that design", and the security challenger judges `goal` against a plan that no longer names the guard. Run row 84 in `status.jsonl` cut ", keeping it is the owner's call" from this line, but kept the matching fix for plan-review-1. This contradicts the plan's Edge Case ("it does not delete the part automatically") and its Security & Privacy line ("[not] let an agent weaken ... safeguards").
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions-coverage.test.ts` `a smallest-change review caveat reaches the owner as a question, never as an applied edit` fails on the `[smallest-change]` line for `bkit-design-review-1` in `.bkit/instructions.md`. That line records under `CRITICAL` but names no owner-question section. Derive the checked lines from every `[smallest-change]` line that says `CRITICAL`, so the plan-review-1 line (which names `Open Questions & Assumptions`) passes and the design-review-1 line fails.
<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->
- [ ] **TASK 8:** A headless design run (`GRILL_ASK` = false, a `bkit-cloud.yml` dispatch) or an owner who answers "stop" leaves the new smaller-change `Q1` unanswered, the Grill takes its recommended smaller change as given, and the design is built on a cut scope no owner chose
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-design.md:277` · **Round:** 1
  - **DONE WHEN:** The smaller-change `Q1` bullet pins `Default if unanswered` to the issue as written, so the `GRILL_ASK` = false walk (Step 3 sub-step 1) and a human stop record the larger scope as `Assumed, not confirmed` and never assume the cut. This matches the plan's Edge Case "Suggest, never decide … no agent cuts scope by itself", while the existing headless and stop routes stay as they are. The `.bkit/core/.bkit/workflows.md` Step 3 row, the `.bkit/instructions.md` `[smallest-change]` workflow line, `bkit-design.none.txt` and every host copy match.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `the Grill's smaller-change question defaults to the issue as written` fails because the `Q1` smaller-change bullet in `bkit-design.md` Step 3 names no `Default if unanswered`, so the generic `Default if unanswered: the design assumes A` line makes the recommended option the default.
<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->
- [ ] **TASK 9:** A no-design plan that goes larger already asks the smaller choice in `Open Questions & Assumptions` (generator rule `Smallest alternative`), yet `@bkit-plan-review-1` still raises it as `CRITICAL` because an open question is not a rejection, so `@bkit-plan-update` asks the owner a second time; a designed plan whose design never named the alternative gets its settled approach reopened the same way
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-plan-review-1.md:77` · **Round:** 1
  - **DONE WHEN:** The reviewer's smaller-alternative line fires only for a plan with no source design, and only when `Open Questions & Assumptions` does not already ask that choice. A designed plan keeps following and citing its design, as the plan's Success Criteria ("A plan with a design follows and cites that design") and Process Sketch ("cites and carries that answer instead of reopening it") require. The owner then sees the choice once, and re-review round 2 (`bkit-plan.md` Step 5) does not raise it again. The `.bkit/instructions.md` `[smallest-change]` line for `bkit-plan-review-1` and every host mirror match.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked` fails because `bkit-plan-review-1.md:77` exempts only an alternative that a design or owner decision "rejected". Neither the generator's own `Open Questions & Assumptions` entry for the same choice nor a source design that settled the approach is exempt.
<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->
- [ ] **TASK 10:** A diff adds an unauthenticated route or an injectable helper that no deployed caller reaches yet; the security challenger reads "no real path produces its input today" as true, rates the finding `LOW`, and the build defers it instead of fixing it
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-challenge-2.md:88` · **Round:** 1
  - **DONE WHEN:** Beside the shared `challenge-low-no-real-path` clause (`.bkit/instructions.md:3984`), `bkit-build-challenge-2` states two things. First, "today" means the code the diff leaves. Second, a path that untrusted input or an attacker can reach still counts when nobody has exploited or seen it yet. The shared line carries neither. The plan required both for this prompt ("Untrusted external input and an honest accidental path can be real paths; absence of a prior incident alone does not establish absence of a current path", plan Architecture § `bkit-build-challenge-2.md`, Task 5). Run row 84 merged the challengers onto one line without recording this as a departure. Impact: a `LOW` finding becomes a deferral row, never a fix task (`.bkit/core/workflows/bkit-build.md:1163`). The same change also adds a "seen on a real run / found only by reading code" intake field, which pushes a model to read "unseen" as "no path".
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions-coverage.test.ts` `bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause` fails because `.bkit/instructions.md` registers only `challenge-low-no-real-path` (carriers `bkit-build-challenge-*`). No clause registered with `bkit-build-challenge-2` as its carrier keeps a reachable but unobserved attacker or untrusted-input path, in the code the diff leaves, at its severity.
<!-- bkit:task 10 end -->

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

## Deviations

Stop at the Step 16 held close.
