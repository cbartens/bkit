# Brief: group 5 — Challenge round 1 findings (tests)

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
- Group 4: Challenge round 2 findings — done
  - TASK 13: A headless design run (`GRILL_ASK` = false, a `bkit-cloud.yml` dispatch) or an owner "stop" leaves the smaller-change `Q1` unanswered, and Step 3 still records it under `Assumed, not confirmed` with its recommended answer (the smaller change), so `decisions record --from-grill` writes the scope cut as a `decision-answer` row and the unreviewed draft scenario is built on it — done
  - TASK 14: A plan built from a design that never discussed a smaller alternative gets that design's approach reopened: `@bkit-plan-generate` asks it in `Open Questions & Assumptions` and `@bkit-plan-review-1` raises it as `CRITICAL`, because both exempt a design only when it "settles" the alternative, not when it exists; the passing task 12 test cannot tell the two apart — done
  - TASK 15: A plan's webhook signature check or rate limit is not a `Success Criteria` row, so `@bkit-plan-review-1` raises dropping it as a smaller alternative under `CRITICAL`; `@bkit-plan-update` asks it with the cut recommended and assumed by default, and an unanswered or headless plan builds without the safeguard — done
- Group 5: Challenge round 1 findings — this group
  - TASK 16: An unattended design gets a necessity caveat on a part no `Success Criteria` row names; `@bkit-design-update` writes the question with the reviewer's cut as its `Default if unanswered`, the plan follows the design and assumes the cut, and the build drops behaviour the issue asked for with no owner answer — open
  - TASK 17: An owner's Task issue offers a `Smallest fix` that "leaves out" the webhook signature check; on `/bkit-build`, `@bkit-build-plan-convert` decides by itself "whether the plan takes it", and the unattended build ships without the check — open
  - TASK 18: A consumer's library diff adds an exported query helper with SQL injection and no caller inside the repo; the security challenger reads "no real path produces its input in the code the diff leaves" as true, rates it `LOW`, and the published package ships it as a `low-severity` deferral — open

## The work

<!-- bkit:task 16 start -->
- [ ] **TASK 16:** An unattended design gets a necessity caveat on a part no `Success Criteria` row names; `@bkit-design-update` writes the question with the reviewer's cut as its `Default if unanswered`, the plan follows the design and assumes the cut, and the build drops behaviour the issue asked for with no owner answer
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-design-review-1.md:77` · **Round:** 1
  - **DONE WHEN:** The necessity caveat line at `.bkit/core/prompts/bkit-design-review-1.md:77` names `Default if unanswered: the design as written`, the way `.bkit/core/prompts/bkit-plan-review-1.md:77` names `the plan as written` and the Grill's `Q1` (`.bkit/core/workflows/bkit-design.md:277`) names `the issue as written`. The `Smallest alternative` question at `.bkit/core/prompts/bkit-plan-generate.md:50` names `Default if unanswered: the plan as written` too: `bkit-plan-review-1.md:77` skips a choice "that section already asks", so its pinned default never reaches a question the generator asked first. Path today: `bkit-design-update.md:81` (step 10) asks only for "a `Default if unanswered`", and the shared question form makes it `the design assumes A` with A the recommended option, which for a necessity caveat is the cut. `bkit-plan-generate.md:48` carries the design's options and recommendation with `the plan assumes A`. `bkit-plan-review-1.md:77` stays silent because a source design exists. Decision `909-plan-review-reminders-not-a-stop` means no workflow point waits for the owner's Gate 1 answer. The result breaks the plan's Edge Case "Suggest, never decide … no agent cuts scope by itself" and its Security & Privacy line ("[not] let an agent weaken approved scope"). Task 7 requires the design to keep the part "until the owner answers", but its test checks only the routing. The two `[smallest-change]` store lines in `.bkit/instructions.md` (`:12252`, `:12344`) and every host mirror match.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions-coverage.test.ts` `every smallest-change owner question defaults to the work as written` fails on the `[smallest-change]` store lines for `bkit-design-review-1` (`.bkit/instructions.md:12252`) and `bkit-plan-generate` (`:12344`). Both say "ask in" an Open Questions section, and neither carries a `Default if unanswered:` that names the work as written; the `bkit-plan-review-1` line (`:12397`) passes. Derive the checked lines from every `[smallest-change]` line that contains "ask in", not from a hand-written list.
<!-- bkit:task 16 end -->

<!-- bkit:task 17 start -->
- [ ] **TASK 17:** An owner's Task issue offers a `Smallest fix` that "leaves out" the webhook signature check; on `/bkit-build`, `@bkit-build-plan-convert` decides by itself "whether the plan takes it", and the unattended build ships without the check
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-convert.md:73` · **Round:** 1
  - **DONE WHEN:** The convert line at `.bkit/core/prompts/bkit-build-plan-convert.md:73` records an input's `Smallest fix` as a suggestion: the plan takes the issue as written unless a recorded owner choice picked the smaller fix, and never takes a smaller fix that leaves out a safeguard, test or observability part. The `**Smallest alternative:**` bullet at `.bkit/core/prompts/bkit-plan-generate.md:50` carries the same safeguard, test and observability exemption, and its question carries `Default if unanswered: the plan as written`, as `bkit-plan-review-1.md:77` already does. Today the forms ask the filer what the smallest fix "leaves out" (`.bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml:121`). The convert line lets the agent decide adoption with no default and no exemption. Convert carries no `Smallest change` rule ("the owner decides"). `/bkit-build` goes from Step 4 to Step 5 with no owner gate after convert (`.bkit/core/workflows/bkit-build.md:626-638`). The only backstop, "carry over every end state and test ... never weaken them" (`bkit-build-plan-convert.md:74`), does not cover a safeguard the issue names only in its tasks or edge cases. The build challengers then judge against a plan that no longer names the check. This breaks the plan's Edge Cases "Suggest, never decide ... no agent cuts scope by itself" and "A smaller fix drops required behavior, tests, safeguards or observability → Reject it", and its Security & Privacy line "[not] let an agent weaken approved scope or safeguards". The `.bkit/instructions.md` lines for both prompts and every host mirror match.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the converter takes a smallest fix only by owner choice and never one that leaves out a safeguard` fails because the `Smallest fix` line in `.bkit/core/prompts/bkit-build-plan-convert.md` says "with whether the plan takes it" and names neither "the issue as written" nor a safeguard, test or observability exemption.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the plan generator's smallest-alternative question keeps safeguards and defaults to the plan as written` fails because the `**Smallest alternative:**` bullet in `.bkit/core/prompts/bkit-plan-generate.md` names no safeguard exemption and no `Default if unanswered:`.
<!-- bkit:task 17 end -->

<!-- bkit:task 18 start -->
- [ ] **TASK 18:** A consumer's library diff adds an exported query helper with SQL injection and no caller inside the repo; the security challenger reads "no real path produces its input in the code the diff leaves" as true, rates it `LOW`, and the published package ships it as a `low-severity` deferral
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-challenge-2.md:88` · **Round:** 1
  - **DONE WHEN:** The shared `challenge-low-no-real-path` clause (`.bkit/instructions.md` § Clauses, carried at `bkit-build-challenge-2.md:88` and in `bkit-build-challenge-1.md`) counts every entry point the diff ships as a real path. That includes a public export of a published package, a route, a CLI flag, a message or webhook handler, and any input that code outside the repo supplies. Today the clause limits paths to "the code the diff leaves". The callers of a library's public API live outside the repo, so the clause's first half rates the finding `LOW` before its "untrusted-input path, even unobserved" half applies. A `LOW` finding becomes a deferral row, never a fix task (`.bkit/core/workflows/bkit-build.md:1163`), and the next diff that only calls the helper does not show the helper itself. bkit is stack-agnostic, so a consumer that publishes a library or SDK loses its main attack surface from the security challenge. The plan's Security & Privacy section says "A code-reading discovery can have a real exploitable path even without a recorded incident; classify the path, not the discovery method", and its Architecture entry for `bkit-build-challenge-2.md` counts "untrusted external input" as a real path. The existing test `bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause` and every host mirror match the new wording.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions-coverage.test.ts` `the challenger LOW clause counts a shipped entry point as a real path` fails because the `challenge-low-no-real-path` clause text in `.bkit/instructions.md` names no public export, entry point or caller outside the repo.
<!-- bkit:task 18 end -->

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
| the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 9 |
| bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause | Unit | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 10 |
| bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause | Unit | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 11 |
| the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 12 |
| the smaller-alternative checks skip every plan that has a source design | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 14 |
| every smallest-change CRITICAL line exempts a safeguard, test or observability part | Unit | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 15 |
| the plan reviewer's smaller-alternative question defaults to the plan as written | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 15 |
| every smallest-change owner question defaults to the work as written | Unit | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 16 |
| the converter takes a smallest fix only by owner choice and never one that leaves out a safeguard | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 17 |
| the plan generator's smallest-alternative question keeps safeguards and defaults to the plan as written | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 17 |
| the challenger LOW clause counts a shipped entry point as a real path | Unit | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 18 |
