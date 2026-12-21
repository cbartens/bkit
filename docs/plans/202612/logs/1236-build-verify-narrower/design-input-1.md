## Session Prompt — this run's, newer than everything below

Run $bkit-design #1236 publish=false via router and Codex skill from main checkout. Fresh FID. Standard worktree setup, merge dev --no-edit before next step, stop on conflicts. In progress confirmed. Removes: repeated full-group checks that contribute no evidence. Design only, no build. Define controlled measurement of full versus narrower post-fix verification and post-challenge holistic review on real cases, covering previously missed cross-group and doc regressions. Preserve first verification and all product safeguards. Do not switch providers, spend on Opus trials or replace required evidence with model estimates. Distinguish design work available now from the later controlled Opus 5.5 high trial and routing dependency, which require separate coordination. No extra tooling or tracker issues. Stop before branches land, return final SHA and open decisions.

## Issue description — oldest

### Problem

`bkit-build-plan-verify` is the most expensive helper in a build. In the Claude week of 9–14 Dec it cost $203 at list price over 153 runs, about 9% of the weekly meter. In the week before it cost $256 over 167 runs. Most of that cost goes on re-checks that find nothing.

Across the 104 verify reports from 8 bkit builds that week (#1135, #1180, #885, #1001, #1208, #1155, #1214, #1215), plus the 11 builds of 2–9 Dec analyzed in [#1197 — Most task groups fail first verify; half only on docs or missed checks](https://github.com/cbartens/bkit/issues/1197):

- **Re-checks after a fix round are more than half the runs.** 55 of 104 runs were a second or later check after a fix round, and 34 of those 55 passed with no gaps. Every re-check reads the whole task group again on Opus at high effort, even when the fix round touched one gap.
- **Post-challenge holistic verifies repeat the full feature check.** In the 2–9 Dec builds, 24 holistic verifies ran after challenge fix groups (15 PASS, 9 FAIL/CONCERNS). Four of the 9 caught real cross-group regressions or contract bugs, so skipping post-challenge holistic verify outright is unsafe, while scoping it to the newly added challenge fix groups and their cross-group/doc impact has not been measured yet.
- **Mechanical gaps and pre-verify routing are tracked separately** (see Constraints and non-goals).

### Outcome

Verify costs less per build without losing regression coverage: post-fix re-checks (and, if validated by measurement, post-challenge holistic verifies) read a narrower scope focused on the prior gaps, the new diff, and their cross-group/doc impact rather than re-reading every already-verified task from scratch.

### Success criteria

- A post-fix re-check reads the previous verify report's gaps, the fix round's diff, and the planned checks those gaps belong to, rather than re-verifying untouched tasks of the group.
- A comparative trial on real post-fix and post-challenge changes (keeping the model fixed at Opus 5.5 high to isolate scope from [#1202 — Investigate lower effort and cheaper models in workflow loops](https://github.com/cbartens/bkit/issues/1202)) measures new defects missed, unnecessary repeat findings, extra rounds, and total tokens through completion.
- Post-challenge holistic verify narrowing is adopted only if the trial shows it keeps catching cross-group regressions and stale docs after challenge fixes.
- The holistic verifier's log inputs are cut down to what the narrower scope needs, so it spends less time reading logs (deferral `951-trim-holistic-verifier-inputs`: reading logs, judging and writing reports took 35 of 442 holistic agent minutes in one build).
- The weekly measurement on [#1108 — Subscription values](https://github.com/cbartens/bkit/issues/1108) shows verify's share of spend falling without raising downstream challenge or test-tier failures.

### Constraints and non-goals

- The first verify of each task group keeps its current model, effort, and full scope. It is the quality gate.
- Any change to verify's model or effort (including for re-checks only) belongs to [#1202 — Investigate lower effort and cheaper models in workflow loops](https://github.com/cbartens/bkit/issues/1202), undecided. Every re-check keeps Opus 5.5 at high here.
- Direct tool, brief, fixture, and `bkit:gate:changed` fixes for mechanical verify gaps (`bkit:generate`, `bkit:text:ceiling`, `.bkit/instructions.md`, mirrors, `bkit:graph:check`, `bkit:slop:delta`, `Documentation Updates` in briefs, `tests/fixtures/`, Threat-model note rule) are owned by [#1197 — Most task groups fail first verify; half only on docs or missed checks](https://github.com/cbartens/bkit/issues/1197) (`v6.4`).
- Routing known mechanical failures past Opus verify in Steps 7–8 and running `build-holistic-gate` before Opus holistic verify in Step 10 are owned by [#1271 — Route mechanical build failures to fix before Opus verify](https://github.com/cbartens/bkit/issues/1271) (`v6.5`).
- No change to how gaps are logged or to the Decision Pause.
- All hosts move together: Claude, OpenCode, Codex, Cursor, and Antigravity renders stay in parity.

### Open questions

- On real post-fix changes (one local correction, one fix that breaks an earlier criterion, one clean fix with no new gap), what defects does a narrowed re-check miss compared to a full re-check?
- If a narrowed re-check spots a side effect outside the fix diff, should it escalate automatically to a full-group verify?
- Can post-challenge holistic verify safely narrow to the newly added challenge fix groups plus cross-group contracts and docs touched by earlier groups once `build-holistic-gate` runs first (#1271)?

### How it was found

Seen on real runs: the 9–14 Dec Claude Code logs priced by [#1108 — Subscription values](https://github.com/cbartens/bkit/issues/1108) (comment 7688698187) and the 2–9 Dec diagnosis in [#1197 — Most task groups fail first verify; half only on docs or missed checks](https://github.com/cbartens/bkit/issues/1197#issuecomment-7762597491).

### References

- [#1108 — Subscription values](https://github.com/cbartens/bkit/issues/1108) (comment 7688698187 and comment 7533651520)
- [#1197 — Most task groups fail first verify; half only on docs or missed checks](https://github.com/cbartens/bkit/issues/1197) (`v6.4` — mechanical checks, `bkit:generate`, brief, fixtures, Threat-model note rule)
- [#1271 — Route mechanical build failures to fix before Opus verify](https://github.com/cbartens/bkit/issues/1271) (`v6.5` — Step 7/8 pre-verify routing and Step 10 holistic-gate-first)
- [#1202 — Investigate lower effort and cheaper models in workflow loops](https://github.com/cbartens/bkit/issues/1202) (model/effort decisions)
- `.bkit/core/prompts/bkit-build-plan-verify.md`
- `.bkit/core/workflows/bkit-build.md` § Step 8 — Plan Verify and § Step 10 — Plan Verify Holistic

## Issue comment — posted 2026-12-14T05:41:31.000Z

### Scope correction: the model or effort change is not decided

The owner has not decided to run re-checks on a cheaper model or a lower effort. That needs debate first, and it is the question [#1202 — Investigate lower effort and cheaper models in workflow loops](https://github.com/cbartens/bkit/issues/1202) already asks. This comment wins over the body where they differ:

- **Stays in this issue:**
  - re-checks after a fix round read less: the previous report's gaps, the fix round's diff and the planned checks those gaps belong to, not the whole task group;
  - the task helper runs the word-ceiling and instructions register checks before handover.
- **Moves to #1202, undecided:** any change to the verify helper's model or effort, including for re-checks only. Every re-check keeps today's pin, Opus 5.5 at high (`.bkit/core/prompts/bkit-build-plan-verify.md`).
- **Withdrawn from the body:**
  - Outcome: "run on a cheaper setting";
  - Success criteria: "Re-checks run on a cheaper model or effort than the first check" and the verdict-comparison trial;
  - Decisions already made: the bullet about trialling the cheaper re-check. It was a proposal, not a decision;
  - Open questions: "Which cheaper setting for re-checks" and "Does a cheaper re-check need its own helper".

The 9–14 Dec verify numbers in this issue's Problem section are also evidence for #1202. That issue asks to start from real runs, and re-checks are its "later review with a narrower job" case.

## Issue comment — posted 2026-12-15T04:54:49.000Z

### 15 December 2026 · Measure what a narrower re-check could miss

Compare full and narrowed verification on the same post-fix changes. Include one local correction, one fix that breaks an earlier criterion and one correct change with no new gap. Check the delivered behaviour independently. Count new defects missed, unnecessary repeat findings, extra rounds and total tokens through completion. A quiet re-check is valuable when it reliably rules out a regression. Keep the model fixed to isolate the scope change from [#1202 — Investigate lower effort and cheaper models in workflow loops](https://github.com/cbartens/bkit/issues/1202).

[#1092 — Manage: Future Releases milestone · measurement priorities](https://github.com/cbartens/bkit/issues/1092#issuecomment-7723975306)

## Issue comment — posted 2026-12-16T07:29:43.000Z

### 2026-12-16 · Scope adjustment

Updated the title and description so this issue owns only **verify scope narrowing** (and its comparative measurement trial), removing the overlap with the newly split `v6.4` / `v6.5` work:

- **Moved to [#1197 — Most task groups fail first verify; half only on docs or missed checks](https://github.com/cbartens/bkit/issues/1197) (`v6.4`, `next:build`):** running `bkit:text:ceiling`, `instructions.ts`, mirror, graph, and slop checks locally (`bkit:gate:changed`), fixing `bkit:generate` and staged-index traps, including `Documentation Updates` in group briefs, and allowing `tests/fixtures/` in `plan-tests`.
- **Tracked in [#1271 — Route mechanical build failures to fix before Opus verify](https://github.com/cbartens/bkit/issues/1271) (`v6.5`, `next:plan`):** routing deterministic failures past Opus verify in Steps 7–8 and running `build-holistic-gate` ahead of Opus holistic verify in Step 10.
- **Kept here (`Future Releases`, `next:design`):** narrowing post-fix re-checks and evaluating delta-scoped post-challenge holistic verifies (at fixed Opus 5.5 high, separate from [#1202 — Investigate lower effort and cheaper models in workflow loops](https://github.com/cbartens/bkit/issues/1202)).

## Issue comment — posted 2026-12-21T05:07:58.000Z

Ledger check, 2026-12-21: a sweep of every open deferral and failure found 2 rows that this issue covers. They now point at this issue with status `TRIAGED` (local `dev` commit 3e752d2a8, not pushed yet). Close them in the change that lands this issue.

**Already described in this issue**

- `951-skip-holistic-between-challenge-rounds-option-d` (`docs/deferrals.jsonl`, LOW): Skip the holistic check between Build Challenge rounds (option D)

**Proposed additions to this issue's scope** (not yet in the issue text)

- `951-trim-holistic-verifier-inputs` (`docs/deferrals.jsonl`, LOW): A success criterion that the holistic verifier's log inputs are cut down to what the narrower scope needs.

## Issue comment — posted 2026-12-21T05:46:06.000Z

## Plan revision: ledger rows written into the issue (2026-12-21)

The owner approved writing the additions proposed in the [ledger check comment](https://github.com/cbartens/bkit/issues/1236#issuecomment-7902231831) into this issue's description. One item was added. Nothing else in the description changed, and no task was renumbered.

### Changed items

- **Success criteria**, new bullet after the post-challenge holistic verify bullet: the holistic verifier's log inputs are cut down to what the narrower scope needs. Reading logs, judging and writing reports took 35 of 442 holistic agent minutes in one build. Deferral `951-trim-holistic-verifier-inputs`.

## Grill decisions — the owner's answers in this run, the newest text

Settled = the human's answer; the design follows it and flags any departure for the human to confirm. Assumed = unconfirmed default; override only with a stated reason. Open = unknown; the design states how it resolves each.

### Settled

None.

### Assumed, not confirmed

- Q1 Unexpected impact: The manager chose A. Expand immediately, require the full result and count its cost — step 6: Runs finish unattended while preserving coverage.
- Q2 Trial results: The manager chose A. Judge each review separately and retain full verification when evidence is incomplete — step 3: The issue sets distinct requirements for post-challenge review.
- Q3 Draft acceptance scenario: The manager chose A. Use the draft as the starting point — step 3: It follows the success criteria and both prior answers.

### Open

None.

### Draft Acceptance Scenario

> **DRAFT only:** not reviewed by a human; built from the issue and the defaults. Starting point for the design's Acceptance Scenario, not a fixed contract: the design may change any part, and records each change as a Decisions row.

#### Narrative

As a maintainer, I want repeat reviews to cost less while still catching fixes that break earlier work or leave documentation stale. I want evidence from real changes before either kind of review narrows.

#### Success Criteria

1. Every first group review retains full coverage, model and effort. All hosts preserve existing safeguards, gap reporting and decision pauses.
2. Post-fix reviews focus on prior gaps, the fix diff, associated planned checks and affected contracts or documentation. Post-challenge reviews cover new fix groups and their wider effects, reading only the logs needed for that assessment.
3. A separately coordinated trial compares both scopes on identical real changes using Opus 5.5 high. Independent assessment counts missed defects, unnecessary repeat findings, extra rounds and total tokens through completion, including full fallback reviews.
4. Each review type qualifies independently only with complete evidence, zero missed confirmed defects and fewer total tokens. Post-challenge narrowing also requires the mechanical gate to run first.
5. Weekly verification spend share falls without an increase in downstream challenge or test failures.

#### Key Edge Cases

A local correction, a fix that breaks an earlier criterion, a clean fix, a cross-group regression and stale documentation all need real cases. Missing evidence, uncertain impact or an unavailable routing prerequisite keeps full verification in place.

#### Process Sketch

- WHEN a group first reaches verification → THEN the full group is reviewed.
- WHEN a local fix resolves a gap → THEN the trial compares focused and full review on the same change.
- WHEN a fix has unexpected effects or its impact is unclear → THEN the reviewer expands immediately and requires the full result before passing.
- WHEN challenge fixes affect earlier contracts or documentation → THEN the comparison checks whether both reviews detect the regression.
- WHEN evidence for either review type is inconclusive → THEN that review retains full scope.
