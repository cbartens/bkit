## Session Prompt — this run's, newer than everything below

Read .agents/rules.md first, then tmp/manage-1094/worker-rules.md v8. Run bkit-plan #885 publish=false for "Necessity and simplicity across design and review" (https://github.com/cbartens/bkit/issues/885). Use the updated 9 December issue body and its linked 25 November owner decision. Use the one approved question, seven touchpoints including row 6 owned by the separate manager issue, nine cases for evidence and no new trial. Plan the handoffs across issue templates, rules, design, plan and build. Removes duplicated or omitted smallest-fix evaluation. Main checkout has an additional manager friction ledger row. Preserve it. The user authorizes communication between the issue worker and manager. Numeric build settings are manager dispatch controls only. Use the complete version 8 privacy scan, including origins, for every incoming tracked extract.

You are the Codex planning writer, gpt-6.2-astra medium. Return to manager chat 01a25824-4267-7262-a3a8-25729310f0ba, local host. Start from main checkout (repository root) on dev at d2873c15a914975618b8a26fee74610cf269e517. Board status In progress verified by manager. Use the issue worktree made by the workflow (or existing issue worktree for repair). Merge local dev with git merge dev --no-edit there before advancing. Abort conflicts and report. Follow the current .agents/skills/bkit-plan/SKILL.md via the router. Allowed changes: assigned issue plan/design, logs, necessary workflow ledger rows only. Preserve the existing foreign edits to both provider docs in the main checkout and any other writer's changes. Check incoming artifacts for private checkout names before commit. Local step commits and normal workflow step posts are authorized. No feature implementation, no machine test slot, no GitHub workflow edits, no main, no push and no PR. Stop before Close Workflow calls bkit branches land (or any earlier remote publication), send candidate SHA and checks. On a question or stop send the precise evidence/choices to the manager and wait. Manager settings in this brief govern dispatch only. Keep those settings out of the canonical issue plan and acceptance criteria. Respect host refusals.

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
