## Session Prompt — this run's, newer than everything below

#885 publish=false

## Issue description — oldest

### Narrative

Ask “What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?” when writing or reviewing work. Judge the number of moving parts in the finished system and present the trade-offs to the owner for a decision. [Owner’s scope decision, 25 November](https://github.com/cbartens/bkit/issues/885#issuecomment-7154617094)

### Success Criteria

- [ ] One rule in `.agents/rules.md` § Basic Principles owns the question. The issue-shape guide, issue forms and issue audit call for a “Smallest fix” line and a line distinguishing a problem seen on a real run from one found by reading code. When a plan comes directly from an issue, `@bkit-build-plan-convert` carries the smallest fix into the plan.
- [ ] In the existing design Grill, a smaller fix becomes the first question for the owner to choose between it and the issue as written. In design review, `@bkit-design-review-1` raises a caveat for a part that serves no success criterion or guards a case nobody has seen.
- [ ] Both build challengers rate a finding `LOW` when no real path produces its input today. The existing handling of `LOW` findings applies.
- [ ] For a plan without a design, the first entry in `Alternative Approaches & Recommendations` names the smallest approach, what it leaves out, what it gives up and whether the plan takes it. If the plan goes larger without a prior owner decision, `@bkit-plan-generate` puts the choice in `Open Questions & Assumptions`. If `@bkit-plan-review-1` finds a smaller alternative that meets every success criterion, it raises a finding. A plan with a design follows and cites that design.

### Scope and evidence

The owner decided seven uses. This issue delivers rows 1–5 and 7. Row 6 belongs to the manager’s opening round and pre-landing review, where the manager puts a smaller fix in the owner’s question batch. Its implementation belongs to the separate manager issue. [Seven-row decision](https://github.com/cbartens/bkit/issues/885#issuecomment-7154617094) · [#1073 — bkit-manage with PR landing](https://github.com/cbartens/bkit/issues/1073) · [#260 — Coordinate milestone workstreams with bkit-manage](https://github.com/cbartens/bkit/issues/260)

The nine recorded cases supply the evidence. The proposed measured trial, new reviewer, withdrawn synthesis edits, changes to code-writing agents and additional reuse checks are outside this issue. Preserve required behavior, tests, safeguards and observability. The existing approval points cover smaller alternatives. Line-count targets, automatic deletion, weaker gates and blanket bans on abstractions remain outside scope. [Worked examples, 10 November](https://github.com/cbartens/bkit/issues/885#issuecomment-6756289054) · [Additional examples, 21 November](https://github.com/cbartens/bkit/issues/885#issuecomment-7055809515) · [Owner’s constraints and exclusions](https://github.com/cbartens/bkit/issues/885#issuecomment-7154617094)

### Linked work

- [#445 — Review and adopt Ponytail patterns](https://github.com/cbartens/bkit/issues/445) supplied the necessity and end-state complexity questions. Its synthesis edits remain withdrawn.
- [#540 — Review and adopt spec-kit patterns](https://github.com/cbartens/bkit/issues/540) and [#548 — Review and adopt mattpocock/skills patterns](https://github.com/cbartens/bkit/issues/548) informed use of the existing design interview.
- [#868 — Review and adopt Karpathy Skills patterns](https://github.com/cbartens/bkit/issues/868) covers overlapping simplicity and scope principles. [Additional research reference, 15 November](https://github.com/cbartens/bkit/issues/885#issuecomment-6888763358)
- [#43 — Behavioural regression evaluation and measurement](https://github.com/cbartens/bkit/issues/43) was linked for the earlier trial proposal. [#840 — Ship deferred sweep](https://github.com/cbartens/bkit/issues/840) remains a separate workflow decision. [#883 — Validate findings and make review converge](https://github.com/cbartens/bkit/issues/883) is related review work.

### Tracking

The next workflow is `/bkit-plan`. The issue belongs to v6.4 under [#1082 — Area: Independent review, verification and recovery](https://github.com/cbartens/bkit/issues/1082). The original 8 November request was filed under [#754 — Best practice ideas](https://github.com/cbartens/bkit/issues/754). [Filing history](https://github.com/cbartens/bkit/issues/885#issuecomment-7125230360) · [Plan routing check, 1 December](https://github.com/cbartens/bkit/issues/885#issuecomment-7302891007)

## Issue comment — posted 2026-11-10T01:29:48.000Z

## Worked examples: where a "really needed?" check would have helped (2026-11-10)

These came from a scope review of the issues under #843 (review comment: https://github.com/cbartens/bkit/issues/843#issuecomment-6756043605). Each case says where the extra scope came in, what was or should be cut, and the question that would have caught it. They are inputs for this issue's trial, which asks for "cases with needless abstraction, useful reusable structure and genuinely required complexity". The last section lists cases where the complexity was justified, so the trial has both kinds.

### Over-reach cases

**#860 — one incident became an 8-area, size-L build.**

- **What happened:** an agent left `by.model` out of a ledger row, the command refused before writing anything, and the run took the Failure Path.
- **What was planned:** all eight findings of `docs/audits/202611/deterministic-bookkeeping.md`. That means engine-issued run IDs, operation IDs plus payload hashes so a repeated ledger write can't land twice (TASK 4), saved CI polling state across resume (TASK 7), and isolation between runs happening at once. The issue itself says "Opportunities are not all reproduced defects."
- **Cost so far:** group 1 took 8 verify attempts and 3 owner decisions, and the branch adds 1,894 lines with group 2 still in progress.
- **The direction is right.** Moving counting, copying and formatting out of prompts and into engine verbs matches bkit's own rule that engine verbs decide. TASK 2 (fill in attribution), TASK 3 (one supported ledger read), TASKs 5-6 (derived counts) and TASK 8 (retry a refused command instead of failing) are that kind of move.
- **The over-reach is specific parts.** TASK 4 guards against a repeated append. But the ledger fold is last-wins by key (`.bkit/core/.bkit/jsonl.md:328`), so a repeated row is just a repeated update, and the existing fold already absorbs it. TASK 7 rests on a source read (`runs.ts:1786`), not a seen failure. And bundling all eight areas into one issue made one incident wait on everything.
- **Question that would have caught it:** "Which of these areas fixes what was seen, and which are found only by reading code? Does any existing mechanism already absorb the speculative ones?"

**#849 — the cheap fix was made to wait for the expensive one.**

- **What happened:** local `dev` keeps ending behind `origin/dev` after closes. A fast-forward after the last landing fixes it.
- **What was designed:** a recovery tool on top (`bkit branches dev-status` / `dev-reconcile`, `@bkit-utility-sync-dev`). It proves which local commits GitHub already holds inside squashes, replays the rest in a throwaway checkout, and keeps backup branches and a hold ref.
- **The design then made the automatic sync (WS-6) `Requires [WS-1, WS-3, WS-4]`**, only because the sync's message points at the recovery tool. The spike disproved 5 of 11 claims, and the design run ended in a Workflow Failure. Its test list covered cases nobody has seen: a non-English git locale, commits empty from the start, the server refusing a push the owner already approved, install failing after a fast-forward.
- **Cut:** the recovery tool. The scope decision is in the #849 body.
- **Questions that would have caught it:** "Does the smallest fix for what was seen depend on anything speculative?" and "Has anyone hit the case the extra tool exists for?"

**#901 — the proposed fix taught the code every shape instead of pinning one.**

- **What happened:** the challenge merge writes matrix rows in the template's column order. It broke on plans whose matrix had an extra `#` column, which a plan-writing agent made up on its own in October.
- **What was proposed:** fill cells by column name, recognise synonyms (`Behaviour`, `Tier`, `File`, `Test`), split the exit-23 routing, and add one test per shape.
- **Cut to:** pin the template header in the plan check. Build Step 4 already rewrites a plan the check refuses (`.bkit/core/workflows/bkit-build.md:496`), so old plans get fixed automatically and the merge code doesn't change. The scope decision is in the #901 body.
- **Question that would have caught it:** "Is the variation we're accommodating something we want, or something to forbid at the source?"

**#891 — challenge rounds grew the plan from 14 to 22 tasks.**

- **What happened:** builds got stuck when `dev` already had red tests the owner had accepted.
- **What the build added:** challenge round 1 added TASKs 15-22 as MEDIUM, `Fixable: true` findings, so they are built automatically with no owner question. Several guard inputs nobody has seen. TASK 19 is one: a `Gate: FAIL` line hidden inside a pause item's text makes a resume skip the owner's answer. TASK 21 is another: a failing case skipped at the base commit by an `it.skipIf` on an env var.
- **The branch:** `feat/891-build-gate-stuck` adds 2,261 lines across 27 files under `.bkit/core`.
- **Questions that would have caught it:** for challenge findings, "Is this input produced by any real path today?" and "Does the build stop for the owner on hardening that no real run has hit?" Right now `Fixable: true` lets such findings through with no owner question.

**#842 gap D — a finding from reading code alone.**

- **What it was:** two ships at once, each passing CI alone, merge code that breaks `dev` together. This was found by reading the source; the issue says "No ship run has reproduced them yet."
- **Why it's worth noting:** it may be worth fixing. But nothing in the issue format asked for the trigger's likelihood, so it went in on the same footing as gaps A-C, which match how bkit is actually used (laptop and cloud builds at the same time).
- **Question that would have caught it:** "Seen on a real run, or found by reading code? If the latter, what real sequence triggers it, and how often?"

### Where the extra scope comes in

1. **Issue writing from reading code.** Gaps found by reading source go in alongside seen failures, and no field says which is which (#842, #860).
2. **One incident widened to a whole audit's findings** in one issue (#860).
3. **The cheap fix made to depend on the speculative part** (#849, WS-6 on WS-1/3/4).
4. **Accommodating variation instead of forbidding it** where plans are written (#901).
5. **Challenge findings for unseen inputs**, built automatically because they are marked `Fixable: true` (#891).
6. **Test lists for cases nobody has seen** (#849).

### Candidate check questions for the trial

- Was it seen on a real run? Link the run or log. If it was only found by reading code, what real sequence triggers it, and how often?
- Does the smallest fix for what was seen depend on anything speculative? If so, split it out.
- Does an existing mechanism already absorb it? Examples: the last-wins fold, build Step 4's plan rewrite, branch protection.
- Is this variation something to support, or something to forbid where the input is written?
- For a challenge finding: does any real path produce this input today?

### Complexity that was justified (control cases for the trial)

- **#842 gap F:** ship deletes commits made after a PR was merged by hand. It is rare, but it loses work, and the guard (`notOnDev`) already existed, so it was cheap.
- **#842 gaps A-C and E:** found by reading code, but they match how bkit is actually used, with feature branches built on a laptop and in the cloud at the same time.
- **#889, #900:** each hits every run that meets a common trigger (any holistic gap; any `Fix now` at a verify pause). The fix scope matches what was seen.

## Issue comment — posted 2026-11-15T03:48:24.000Z

### Additional research reference — 15 November 2026

The reading-list review on [Best practice ideas #754](https://github.com/cbartens/bkit/issues/754#issuecomment-6837001863) identified [Anthropic — Building effective agents](https://www.anthropic.com/research/building-effective-agents) as a useful source for this existing umbrella.

Compare its preference for simple, composable approaches and its distinction between predefined workflows and autonomous agents with the current design interview and the worked examples already recorded here. Use it to sharpen the question of whether extra autonomy or orchestration is necessary, and how its value will be measured. The article is historical guidance; confirm current tooling separately.

This reference supports the existing necessity/simplicity trial. It does not revive withdrawn prompt changes, introduce another framework or add a separate review issue.

## Issue comment — posted 2026-11-21T02:19:08.000Z

Examples of issues that had simpler solutions #1023 #808 #1024 #947

## Issue comment — posted 2026-11-24T07:39:36.000Z

2026-11-24 · Tracker organisation

Filed [#885 — Necessity and simplicity across design and review](https://github.com/cbartens/bkit/issues/885) as a **Task** under [#1082 — Area: Independent review, verification and recovery](https://github.com/cbartens/bkit/issues/1082) in [v6.4](https://github.com/cbartens/bkit/milestone/20).

Former parent: [#754](https://github.com/cbartens/bkit/issues/754).

Status: Ready · Priority: High · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-25T06:16:12.000Z

## Scope decided by the owner, 2026-11-25

The owner decided where the simplicity check goes. Where this comment disagrees with the issue body, this comment is the newer text.

### The question

> What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?

The question is written once, as a rule. Each place below uses that wording instead of carrying its own copy, so the same paragraph does not land in ten prompts.

### Where it goes (decided: rows 1 to 7)

<!-- prettier-ignore -->
| # | Where | What changes | Case on record it would have caught |
| --- | --- | --- | --- |
| 1 | `.agents/rules.md` § Basic Principles | One new rule carrying the question. bkit already copies rules into the prompts that need them. | The shared wording for every row below. |
| 2 | The issue template: `.bkit/trackers.md` § Issue shapes, the issue forms, `docs/templates/bkit-audit-issues.md` | A "Smallest fix" line, and a line saying whether the problem was seen on a real run or found by reading code. | Seven of the nine cases (see Evidence). |
| 3 | `/bkit-design` Step 3 — Grill (the interview with the owner) | When a smaller fix exists, it is the first question asked: the smallest fix, or the issue as written. | [Keep local dev synchronized after workflow close #849](https://github.com/cbartens/bkit/issues/849) |
| 4 | `/bkit-design` Step 6 — Design Review, `@bkit-design-review-1` | A new caveat when a part of the design serves no success criterion, or guards a case nobody has seen. | The check on the finished design. |
| 5 | `/bkit-build` challenge, `@bkit-build-challenge-1` and `@bkit-build-challenge-2` | A finding whose input no real path produces today is rated `LOW`. The rule "Finish over deferrals" already defers `LOW` challenge findings instead of building them. | [Build: gate stuck on tests already red on dev, owner accept ignored #891](https://github.com/cbartens/bkit/issues/891) |
| 6 | `/bkit-manage`, the opening round and the review before a landing | The manager reads the "Smallest fix" line, or finds a smaller fix by reading the code, and puts it in the owner's question batch. | [Treat an empty related-issues search as inconclusive #808](https://github.com/cbartens/bkit/issues/808), where the manager settled on the larger fix by itself. |
| 7 | `/bkit-plan`, for a plan with no design: `docs/templates/bkit-plan.md` § Alternative Approaches & Recommendations, `@bkit-plan-generate`, `@bkit-plan-review-1` step 7 | The plan names the smallest approach and says whether it takes it; a larger choice nobody decided becomes an owner question; a smaller alternative found in review is a finding. Detail below. | None on record. It closes the gap rows 3 and 4 leave when no design was run. |

Row 2 also covers a plan written straight into an issue: the line sits in the issue, and `@bkit-build-plan-convert` carries it into the plan.

Row 6 is built with [`/bkit-manage` with PR landing #1073](https://github.com/cbartens/bkit/issues/1073), not in this issue. It is cross-linked on [Milestone orchestrator: autonomous /bkit-manage PM loop for workstreams #260](https://github.com/cbartens/bkit/issues/260).

### Row 7 in detail: a plan with no design

`/bkit-plan` can run on an issue that never had a design. Rows 3 and 4 both sit inside `/bkit-design`, so such a plan gets neither, and row 2 only helps when the issue was written in the template's shape. Row 7 adds no new subagent and no new template section:

- **`docs/templates/bkit-plan.md` § Alternative Approaches & Recommendations.** The section already lists the paths rejected and why. Its first entry becomes the smallest approach considered: what it is, what it leaves out, what it gives up, and whether the plan takes it.
- **`@bkit-plan-generate`.** It already fills that section. When the plan goes larger than the smallest approach and no design or owner answer decided that, it raises the choice under `Open Questions & Assumptions`, which the owner already confirms. This stands in for the Grill question on a run that had no interview.
- **`@bkit-plan-review-1` step 7.** It already generates alternatives. A smaller alternative that still meets every success criterion becomes a finding, not an optional improvement.

When a design exists, the plan keeps following it: `@bkit-plan-review-1` already marks a task with no source as `CRITICAL`, and the entry points at the design.

### Left as it is

- **`@bkit-design-generate`.** The edits withdrawn in [Review and adopt Ponytail patterns #445](https://github.com/cbartens/bkit/issues/445) stay withdrawn.
- **No new reviewer agent.** Row 4 replaces the third design reviewer (`bkit-design-review-3`) proposed in #445. `@bkit-design-review-1` already raises reuse and size caveats, so one more caveat kind extends what exists.
- **The build agents that write code.** They build an approved plan faithfully.
- **Reuse.** "Is it already in the repo?" is already checked in the design review and in the plan's `Reuse Inventory`.

### Constraints

- **Smallest means the fewest moving parts once it is built, not the fewest lines changed.** The new rule must not contradict "End-state over diff-size" or "Completeness over shortcuts".
- **Suggest, never decide.** A smaller fix is a question to the owner: in the Grill, in the plan's open questions, in the manager's batch. No agent cuts scope by itself. Each smaller fix gives something up, and the owner weighs that.
- The body's constraints still hold: no line-count target, no automatic deletion, no weakening of gates, no extra approval stage.

### Evidence

Nine cases are on record: the five worked examples in the comment of 2026-11-10 above, and four issues where a smaller fix was found by reading the issue against the code before any workflow ran.

<!-- prettier-ignore -->
| Issue | As written | Smaller fix |
| --- | --- | --- |
| [Docs index: stop marking workflows.md and prompts.md always-read #1023](https://github.com/cbartens/bkit/issues/1023) | Two rows, a rewrite of a shared step in 35 prompts, a size-limit test | The two rows |
| [Treat an empty related-issues search as inconclusive #808](https://github.com/cbartens/bkit/issues/808) | A new engine command with a control query | One string in `.bkit/core/engine/commands/workflow/issues.ts` |
| [Ledger query: filter the knowledge ledger, do not print it all #1024](https://github.com/cbartens/bkit/issues/1024) | `--terms=`, `--references=`, a change to the deferred sweep | One line per entry: 281,033 bytes down to 26,423 |
| [After compaction, agents skip re-reading the rules file #947](https://github.com/cbartens/bkit/issues/947) | Five hosts, a 9-in-10 bar, a new `bkit stats` measure | A second sentence when the hook's `source` is `compact` |

Seven of the nine were over-scoped when the issue was written. Two grew inside a run: #849 during its design run, and #891 in a build challenge round. That split is the commenting agent's reading of the comments, not a recorded fact.

### Also decided

- **No trial.** The body's success criteria ask for a measured trial through [Behavioural regression evaluation and measurement #43](https://github.com/cbartens/bkit/issues/43) before anything is integrated. That trial is not part of this issue: the seven changes go in directly, and the nine cases above are the evidence.
- **The next workflow is `/bkit-plan`.** The places and the question are decided, so the issue needs no design run. It carries `next:plan`.

## Issue comment — posted 2026-12-01T06:27:21.000Z

**2026-12-01 — Build-readiness audit: returned to `next:plan`.**

Verified against `dev`: this hits the `/bkit-plan` trigger in `.bkit/trackers.md` § Issue shapes (cross-step workflow contract changes across `/bkit-design`, `/bkit-plan`, `/bkit-build`, `@bkit-build-plan-convert` output contract, `.bkit/instructions.md` carrier sync, and `scripts/gate/bkit-text-ceiling.json`), and matches the owner's 2026-11-25 scope comment (`"The next workflow is /bkit-plan"`).

## Issue comment — posted 2026-12-05T04:49:59.000Z

Related to https://github.com/cbartens/bkit/issues/883

## Issue comment — posted 2026-12-09T01:04:38.000Z

9 December planning input. The body now reflects the 25 November scope decision, including four measurable outcomes, the nine existing examples as evidence, and the separate manager work on [#1073 — `/bkit-manage` with PR landing](https://github.com/cbartens/bkit/issues/1073). The next phase is plan.

## Issue comment — posted 2026-12-09T06:22:53.000Z

The reviewed plan landed on local `dev` at `be6c47a753b145e8fe465bb0c5bf7074e661e4a3`. The refreshed candidate passed strict plan and ledger validation, whitespace, Prettier, Vale and the two targeted test suites. This records the local planning close.

## Issue comment — posted 2026-12-10T22:44:00.000Z

**Half yes.** I wouldn't add simplicity as a fifth quality on #1180's list. I would join the two rules, though: as written they give different answers in one case, and neither issue records a decision on how they relate. "Simpl" appears nowhere in #1180.

**How each rule works on its branch now**

- #1180's `Decision order` (`.worktrees/1180-rules-one-decision/.bkit/core/.agents/rules.md:26`) ranks options that are already on the table. Step 1 sends scope changes to you. Step 5 picks the option no other beats on usability, maintainability, speed or running cost, judged on the finished system.
- #885's `Smallest change` (`.worktrees/885-necessity-simplicity-across/.bkit/core/.agents/rules.md:26`) does a different job. It makes an agent come up with the smaller option in the first place, then hands it to you: "the owner decides".

**Why simplicity shouldn't be a fifth quality in step 5**

- **It wouldn't have caught #885's cases.** In #808, #1023, #1024 and #947, the smaller fix dropped something the issue asked for: a control query, a size-limit test, new flags. Dropping something is a scope change, so step 1 already sends it to you. The real problem was that nobody suggested the smaller fix. Ranking can't pick an option nobody put forward, and putting it forward is #885's job.
- **It makes step 5 decide less often.** Step 5 only picks an option when no other option is better on any of the qualities. Each quality you add makes that rarer, so more choices fall through to `Project Goals` or stay open, and more questions come to you.
- **It counts the same thing twice.** "Fewest moving parts once built" is most of what maintainability means. Both rules already judge the finished system, not lines changed.

**Where the two rules clash**

Say there are two ways to deliver exactly what the issue asks, and one has fewer moving parts (it reuses a function instead of adding a module). #885 says you decide. #1180 says the agent picks it at step 5 without asking. #1180 has this right: nothing is given up, so there's nothing for you to weigh, and #885's "the owner decides" would send routine design choices to you.

**Two small wording fixes**

1. In step 5 of `Decision order`, write "maintainability (fewest moving parts once built)". Simplicity then counts without becoming a new quality.
2. In `Smallest change`, replace "the owner decides" with "what it leaves out goes to the owner (`Decision order`, step 1)".

Both change rule wording, so both change word counts, and the word-limit check fails if a folder's total goes up or down. The manager is already working to those limits for #1180, so these words need to be measured there too.

**Timing:** these edits can go in whenever the second of the two issues lands, without disturbing either build. Both branches add their new rule at the same place (`rules.md:26` and `.bkit/instructions.md:152`), so that merge will hit a conflict anyway. #1180 is further along (final verification, `d25b903d8`), and #885's last gap-fix attempt failed, so #885 will probably land second.

## Plan — docs/plans/202612/885-necessity-simplicity-across-plan.md — last committed 2026-12-11T04:17:51.000Z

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
