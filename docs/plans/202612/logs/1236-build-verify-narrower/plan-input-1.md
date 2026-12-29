## Session Prompt — this run's, newer than everything below

/bkit-plan #1236 publish=false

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

## Issue comment — posted 2026-12-21T08:41:51.000Z

### Local design landing

[#1236 — Build verify: narrower re-checks and post-challenge holistic checks](https://github.com/cbartens/bkit/issues/1236)

The design landed on local `dev` at `b392d5ed8`. Independent review confirmed that the historical challenge additions remain eligible and a changed earlier obligation forces full review. All 15 local document links resolve. The phase included no production changes, paid comparison or model switch.

The [five proposed plans](https://github.com/cbartens/bkit/issues/1236#issuecomment-7905705812) are still proposals. The design summary records unresolved readiness evidence. Exact usage measurement, replayable cases and the mechanical-gate prerequisite still need verification. The [reporting decision](https://github.com/cbartens/bkit/issues/1094#issuecomment-7905880342) remains with the owner. Both production review types stay full. The workflow journal has four missing command records and no missing steps.

## Issue comment — posted 2026-12-22T02:35:26.000Z

**Answered: Q34 A · Planning only, no trial or rollout, by owner, 22 December 2026 at 02:41 UTC.**

## Q34 · Reply in the manager chat

**Recommend A for planning only · Step 7.** Rechecking everything is expensive, but cheaper verification is worthwhile only if coverage holds. First show how one real post-fix example can cite an unchanged obligation and how a changed earlier obligation forces fresh review. Use existing evidence before proposing more tracking. Keep production verification full. This answer cannot authorize a trial, a rollout, a new evidence store or a weaker pass.

### Scope and options

## Which verification evidence can count toward a pass?

[#1236 — Build verify: narrower re-checks and post-challenge holistic checks](https://github.com/cbartens/bkit/issues/1236)

**Q34 — How should a future passing report represent earlier evidence that still applies?**

The [five proposed plans](https://github.com/cbartens/bkit/issues/1236#issuecomment-7905705812) would evaluate when a reviewer can reuse earlier checks after a fix. Independent design review found a real challenge round that added four tasks. The revised design accepts those additions when backed by the matching report, but changing an earlier obligation still triggers a full review.

The report currently promises fresh coverage. Only you can approve changing what a pass means. This choice sets the target for planning. It does not authorize new technology, changing any check, spending on a trial or changing production behavior.

A) Distinguish checks made now from retained evidence and validate complete coverage from both — supports narrowing, but changes the meaning consumed at task ticking and holistic completion.

B) Require every passing report to freshly recheck every task and group — preserves today's reporting semantics, but prevents the intended scope saving.

C) discuss in a side chat

I recommend A for planning at decision step 7. There is no measured winner yet. Retained evidence must identify the exact earlier revision and explain why it still applies. Require a full review when evidence is missing or uncertain. The first review always stays full. Without an answer the existing report contract and full production checks stand.

The design default prepares a candidate that follows earlier findings, the complete fix and its wider effects, expanding on uncertainty. The controlled comparison still needs verified usage data, real cases, independent assessment and separate coordination. A trial result cannot tick a task or approve adoption.

Send one reply in the manager chat

```text
Q34 A
```
```text
Q34 B
```
```text
Q34 C
```

To accept the recommendation

```text
yes to Q34
```

For C, open a separate chat with the following text

```text
help me decide https://github.com/cbartens/bkit/issues/1236#issuecomment-7905705812. Advise only, and post your recommendation as a new comment on that issue.
```

GitHub replies do not constitute approval.

<!-- manage-1094:question-34 -->

## Design — docs/plans/202612/1236-build-verify-narrower-design.md — last committed 2026-12-21T08:41:35.000Z

<!-- bkit:anchor
baseSha: 36fd28bc74199899191833d2d8428672d4d149bb
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS

<!-- verdict:end -->

# Design: Build verify — narrower re-checks and post-challenge holistic checks

## Related Issues

- #1025 — Build and debug: a fix cannot go green by weakening a test (open) — https://github.com/cbartens/bkit/issues/1025
- #993 — Pre-push hook: six review findings from the 922 and 923 builds (open) — https://github.com/cbartens/bkit/issues/993
- #927 — Build and debug: prove a passing planned test red on older code (open) — https://github.com/cbartens/bkit/issues/927
- #1298 — Challenge round 2 reviews other issues' work after a dev merge (closed) — https://github.com/cbartens/bkit/issues/1298
- #1237 — Shared findings engine and build challenge validation (883) (closed) — https://github.com/cbartens/bkit/issues/1237
- #1314 — Count a plan-only fix that cuts failures as progress; contain paths (open) — https://github.com/cbartens/bkit/issues/1314
- #1331 — Feature: Raise weekly issue throughput of managed runs (open) — https://github.com/cbartens/bkit/issues/1331
- #1271 — Route mechanical build failures to fix before Opus verify (open) — https://github.com/cbartens/bkit/issues/1271
- #1244 — Review and adapt Roblox AI code review patterns (open) — https://github.com/cbartens/bkit/issues/1244
- #1265 — Share docs-only gate rules across pre-push and shipped CI templates (open) — https://github.com/cbartens/bkit/issues/1265

States above are the supplied related-issues snapshot, not a new tracker query.

## Acceptance Scenario

Initial draft for review. Production keeps full verification for both repeat-review types. This design defines a candidate and a later controlled comparison; it supplies no trial result or authorization to run paid trials.

### Narrative

As a maintainer, I want repeat reviews to cost less while still catching fixes that break earlier work or leave documentation stale. I want evidence from real changes before either kind of review narrows.

### Success Criteria

1. Every first group review and first whole-feature review retains full coverage, model and effort; all hosts preserve existing safeguards, gap reporting and decision pauses.
2. Eligible post-fix reviews assess prior gaps, the complete fix diff, associated planned checks and affected contracts or documentation. Eligible post-challenge reviews assess every new fix group and its wider effects, using only applicable initial log inputs with original evidence available for expansion.
3. A separately coordinated comparison uses identical real starting changes and Opus 5.5 high, independent review contexts and independent delivered-behavior assessment. It records missed confirmed defects, unnecessary repeat findings, extra rounds and total tokens through completion, including full expansion.
4. Each review type qualifies independently only with complete evidence, zero missed confirmed defects and fewer total tokens. Post-challenge qualification also requires demonstrated mechanical-gate-first routing. Inconclusive evidence keeps that type full.
5. After any separately approved rollout, weekly verification spend share falls without increased downstream challenge or test failures; absolute verification cost and comparable build exposure remain visible.

### Key Edge Cases

- A local correction, a fix breaking an earlier criterion and a verified clean fix require real replay cases.
- Cross-group contract regressions and stale documentation require real cases, including previously missed cases with reconstructable history. An unchanged caller or document can be affected.
- Missing reports, stale or non-ancestor baselines, unexplained plan changes or revisions to earlier obligations, incomplete diffs, intervening merges and uncertain impact invalidate eligibility or force full expansion.
- Unresolved earlier gaps remain in scope across multiple fix rounds; a later fix cannot silently drop them.
- A full fallback must finish before passing. It preserves the existing attempt accounting, allowances and decision pauses.
- One successful review type cannot qualify the other; an unavailable routing prerequisite keeps holistic review full.

### Process Sketch

WHEN a group or feature first reaches verification → THEN its full scope is reviewed.
WHEN a local fix resolves a gap → THEN the later trial compares focused and full review on the same starting change.
WHEN a fix breaks an earlier criterion or its impact is unclear → THEN review expands immediately and requires the full result before passing.
WHEN challenge fixes affect earlier contracts or leave documentation stale → THEN independent assessment checks both reviews against the real regression.
WHEN a fix is clean → THEN both reviews must establish that outcome without unnecessary repeat findings.
WHEN evidence for either review type is incomplete or its prerequisite is absent → THEN that type retains full verification.

## Out of Scope

- Model, effort or provider changes belong to #1202; the comparison holds Opus 5.5 high fixed to isolate scope.
- Mechanical check fixes belong to #1197; deterministic pre-verify routing and holistic-gate-first ordering belong to #1271. This design specifies the dependency without implementing those changes.
- Executing the paid comparison and adopting a winning scope require separate coordination. This phase produces the design only.
- Skipping holistic review between challenge rounds is excluded: the supplied evidence includes real regressions found there. The existing option-D deferral is not implemented or resolved by this design.
- New helpers, permanent shadow reviews, dependency databases, measurement services, extra tooling and tracker issues are excluded; existing artifacts support the proposed comparison.

## Reuse & Prior Art

<!-- prettier-ignore -->
| Capability | Prior art | Verdict | Why |
| --- | --- | --- | --- |
| Select applicable repeat-review evidence | `.bkit/core/engine/commands/workflow/context.ts`, `status.ts`; `context diff`, current group briefs and verification history; `docs/capabilities.md` module register | EXTEND | Add deterministic identity, chronology and path selection to existing coordination. Semantic impact remains the verifier's judgment. |
| Assess fixes and wider effects | `.bkit/core/prompts/bkit-build-plan-verify.md`; `.bkit/core/workflows/bkit-build.md` Steps 8–10 | EXTEND | One helper already handles group and holistic review. Add repeat inputs and mandatory expansion without a second role. |
| Record truthful coverage and preserve routing | Existing verification report sections, task ticks, `steps finish`, `status route` and Decision Pause | EXTEND | Distinguish newly checked work from retained evidence and validate their combined coverage before any future activation. |
| Trim holistic initial log inputs | Step 10's existing Read list, task logs, prior reports, remediation and decision records | EXTEND | Select exact applicable evidence paths while keeping originals retrievable. |
| Compare scope and monitor later outcomes | Existing feature reports and run logs; weekly measurement described in the input's #1108 reference; `docs/observability.md` | EXTEND | Record paired cases, adjudication and completion costs in existing artifacts, with no new telemetry system. |

No net-new architecture component is proposed.

## Architecture

The proposed shape extends the existing CLI coordination and shared verifier, consistent with [architecture](../../architecture.md) §§ Containers and Package boundaries and [technology](../../technology.md) §§ Stack and Execution Hosts. Both narrower scopes remain disabled pending independent evidence and approval.

The existing workflow engine selects the active run, applicable reports, plan revision, complete comparison range and exact input paths. Selection is deterministic; uncertainty chooses full review. The verifier judges affected behavior, callers, cross-group contracts, tests and documentation. Paths outside the fix diff remain searchable. A passing mechanical gate is evidence about its checks, not proof that semantic impact is bounded.

Post-fix selection starts with every unresolved gap in the applicable previous report, all changes since that review, related planned checks, current test-first evidence and applicable decisions. Earlier satisfied criteria are retained only where the verifier can justify that their evidence still applies. Across successive rounds the chain must preserve the earlier full coverage and every intervening change; the latest small diff alone is insufficient.

Post-challenge selection starts with the active run's last applicable clean whole-feature review, every new challenge fix group, all changes since that clean baseline, affected earlier contracts and documentation, and subsequent gaps and decisions. A report with unresolved gaps does not advance that clean baseline. The first whole-feature review stays full. Post-challenge narrowing additionally waits for #1271's demonstrated gate-first routing; this checkout still invokes holistic verification before the gate in Step 10.

Compare each intervening plan revision with its predecessor, including the test inventory. Record the revisions and supporting run artifacts with the selected context. Only two kinds of change preserve eligibility for the narrower review:

1. A completion tick changes only an existing task's checkbox and matches that task's verification evidence in the active run. The tick alone proves no coverage.
2. For post-challenge review, the run's challenge findings and applicable decisions account for each appended group, its unique new task IDs and the matching additions to the test inventory. Review every new obligation afresh, including its impact on earlier work. A newly added group still receives its full first review.

After accounting for those changes, require the earlier plan to match exactly. Changed criteria, removed or reassigned tests, reused IDs, reordered or missing obligations, conflicting evidence and all unexplained edits require full review. Check intermediate revisions too, so a later reversal cannot hide an invalidating change.

For example, in `78e87a5fa..5a530d0e3`, the prior report lists Task 5, whose checkbox changed in `5ecc13510`. The plan at `f2b4b8678` adds Group 6, Tasks 14–17 and eight test rows. Read both challenge reports at that revision because later rounds reuse their filenames. Report 1 accounts for Tasks 15 and 16. Report 2 accounts for Tasks 14 and 17, with the recorded fix decision for Task 17. These changes pass the plan check only. Review still covers all four tasks and their effects on earlier contracts and documentation. Editing an earlier task's `DONE WHEN` in that same range would require full review even if every addition matched.

Baseline eligibility also requires validated complete task and group coverage. The current clean-round predicate accepts zero-failure `CONCERNS`, including a group-count concern, so a clean classification alone cannot establish eligibility. Baseline selection is a future extension; it cannot rely on a current `cleanBase` output. Decision order step 3 qualifies the step-2 pointer `951-holistic-base-last-clean-check`: the review cites the current predicate, Step 10 continuation and the status test expecting no `cleanBase` field.

Exact relevant log paths replace broad initial history globs only in the eligible candidate. Original evidence remains available, including active decisions whose provenance predates the latest attempt. Missing or contradictory evidence, a plan change outside the two validated cases above, an invalidated baseline, unexpected wider impact or an incomplete comparison requires full review. A truncated diff must be completed or the review cannot pass. Full expansion is automatic and its actual final result controls continuation; it grants no extra allowance or accepted gap.

Before full expansion starts, the proposed flow persists its pending obligation in the existing context/report artifacts. Resume reads that obligation before considering narrower scope and finishes the full review under the existing interruption, attempt and Decision Pause limits. Uncertain evidence requires a full restart. The settled recovery assumption specifies this handover; activation requires its validation.

Changes would originate in shared prompt/workflow sources, existing engine selectors and consumers, catalogs and generated renders for Claude, OpenCode, Codex, Cursor and Antigravity. This design changes no executable contract or installed render. Diffs, logs and fetched text remain untrusted evidence under [security](../../security.md#untrusted-content--prompt-injection); selected inputs retain those boundaries and tracked records exclude secrets and consumer identifiers.

## Data Model

No database, new status event, gap format, verdict or machine header is introduced by this design. Existing versioned Markdown and JSONL records remain canonical, as described in [data schema](../../data-schema.md#checkout-records).

The proposed selected context binds the active run and attempt, plan revision, reviewed revision and current revision, prior report paths, complete diff range, unresolved gaps, applicable brief/check paths and decision sources. This is evidence in the existing context/report artifacts, not a second durable dependency catalog. Baseline identity is established from applicable status and Git history, not inferred from filenames alone.

Existing report bodies would distinguish three sets: tasks and groups checked in this invocation; prior satisfied evidence retained with source revision and applicability reasoning; and unresolved or invalidated coverage. They also record requested scope, actual final scope, expansion reason and final report reference. A retained criterion is not described as freshly rechecked.

Current `Tasks` means tasks judged satisfied, and current holistic `Groups Verified` must equal the plan's group count for PASS. Until an explicit, validated retained-coverage contract is adopted, narrow trial findings are observational and cannot satisfy production PASS or task-ticking requirements. Recommended future semantics are in open question 2: retain headers, identify fresh and retained coverage separately in existing body sections, and have existing consumers validate their union rather than fabricate current checks. Existing gap entries and `Loosened` handling stay intact.

Comparison records in existing run artifacts identify the real case, before/after revisions, plan and evidence revisions, category, review type, arm, actual model/effort, input scope, frozen findings, confirmed defects, final outcome, expansion, rounds, token usage and cost attribution. Independent adjudication references behavior checks and contract/document inspection. No token value or clean outcome is inferred when usage or behavior evidence is unavailable.

Trial readiness requires validating the chosen host usage source against main requests, subagents, retries, cache categories and expansion, with complete totals and arm attribution. [Observability](../../observability.md#harvest--every-repo-every-chat-bkit-repo-only) documents Claude subagent `output` approximately 12 times low and `outputEst` derived from characters divided by four. That estimate cannot establish exact output usage. The spike confirmed the documentation only; host usage reconciliation remains BLOCKED. Missing complete counts make the relevant comparison inconclusive before qualification.

The proposed pending-expansion body entry records run, attempt, invocation, plan and reviewed/current revisions, complete comparison range, selected source paths, requested scope, required full scope, expansion reason and destination report. The owning command emits its existing `[bkit-<noun>]` diagnostic with the same identity and reason. Existing comparison artifacts count expansions by reason, including eligibility rejection, interruption, abandoned narrow work and retries. Only a completed applicable full report clears the pending obligation; a partial report or lost handover evidence requires full review. No machine header or status event is added.

## Components / Flows

The production flow remains full verification. The following describes the separately coordinated comparison and conditional future behavior, not execution in this phase.

For a repeat group review, selection establishes the full-to-current evidence chain and gives the existing helper prior gaps, the complete fix diff and associated checks. The helper follows the fix into affected earlier criteria and documentation, preserves unresolved gaps and expands immediately on uncertainty. The existing remediation and Decision Pause routes consume the actual result with their current limits.

For post-challenge review, selection includes all challenge fix groups since the applicable clean whole-feature review and the earlier obligations they can affect. Reading fewer logs does not remove the obligation to inspect an unchanged contract or document. The existing gate, final tests, challenge review and approval permissions remain in force; [deployment run-level rules](../../deployments.md#run-level-decision-matrix) are unaffected.

The controlled comparison has two independent arms for each review type: current full scope and the proposed gap/diff/impact scope. Register the real case set and completion criteria before running either arm. Minimum category coverage is a local correction, an earlier-criterion break, a clean control, a cross-group regression and stale documentation; category overlap is disclosed. Include previously missed real cross-group and documentation regressions when their original snapshots and challenge provenance can be reconstructed. Missing categories or unresolved provenance leave the relevant result inconclusive.

Both arms start from the same frozen real snapshot with equivalent original evidence available, the same Opus 5.5 high setting and separate contexts. Alternate execution order across cases. Neither arm sees the other arm's reports, hindsight adjudication or later fixes before its findings are frozen. Follow-on repair and verification proceed independently from each arm's findings to the same predeclared completion criteria; external adjudication does not silently fix an arm. Report initial detection and final delivered outcome separately, including defects caught only by full expansion or later safeguards.

Before scheduling, register an identical visible-history manifest for both arms: allowed commits and ancestor objects through the frozen snapshot, original report/plan/decision paths and any original uncommitted evidence. Use separate replay repositories whose object stores and refs contain only allowed history, with separate report directories and no shared worktree object store, later refs, alternate object stores or access to adjudication files. The trial coordinator verifies those boundaries before dispatch. Each arm then sees its own subsequent repairs and reports only. Unavailable original evidence or unverified isolation leaves replay readiness BLOCKED.

Register a positive integer repeat count for every case and arm before either arm runs, together with execution order and the treatment of interrupted runs. Count every scheduled run and retry, including incomplete and abandoned runs, in reported outcomes and spend. Do not select the best repeat or add favorable reruns after seeing results. The later coordinator fixes the count within separately authorized trial resources; this design authorizes no run or spend.

Independent assessment establishes delivered behavior and documentation/contract correctness, including defects missed by both arms. Agreement with the full reviewer is not ground truth. Confirm findings before classifying missed defects or unnecessary repeat findings. A legitimate regression recurring after a fix is not an unnecessary repeat merely because its wording matches an earlier report. Unresolved disagreements remain unknown.

Report each case and review type separately. Count new confirmed defects missed, unnecessary repeat findings, extra remediation/review rounds, expansion frequency and total input/output tokens through completion. Include evidence selection, screening, rereads, retries, abandoned narrow work, required full fallback and later reviews. Show total comparison spend and independent adjudication overhead separately; disclose allocation of shared checks to avoid double counting or hiding costs. The outcome must show both the candidate's narrow detection and its final coverage after safeguards.

Each review type requires complete observed coverage, zero confirmed defects missed by its required verification result and fewer total tokens through completion than its paired full baseline. That result includes a mandatory full expansion when one occurs. A known regression caught only after expansion remains visible even if the final outcome qualifies. A defect first caught by downstream challenge or final tests remains a verifier miss even when eventually fixed; later recovery cannot erase it from qualification. Missing usage, a missing case category, unknown completion, a confirmed verifier miss or unresolved assessment retains full scope. Post-challenge qualification additionally requires the independently delivered routing prerequisite. Small-sample success describes the observed corpus only.

After a separately approved rollout, existing weekly reports compare verification spend share, absolute verification tokens/cost and downstream challenge/test failures across comparable builds. A share reduced by other work becoming more expensive is not evidence of savings. A confirmed miss restores full verification for the affected type; no new bypass or allowance is created.

Before rollout, the approval names the maintainer responsible for each weekly report and the existing configuration or workflow revision that restores full scope. The proposed runbook has the active run orchestrator use full scope immediately on a confirmed miss or incomplete weekly evidence, while that maintainer restores the approved full-scope revision before subsequent eligible reviews. Record the affected type, trigger, evidence, restoration revision and pending runs in existing artifacts. The designated maintainer verifies that the next review of each affected type uses full inputs and completes a full report, then links that report in the handover. Until verification, no affected type resumes narrowing. Missing usage, cost, failure or comparable-build evidence is recorded as unknown and follows the same conservative restoration route; an adverse unconfirmed trend receives maintainer assessment under full scope. The settled restoration assumption defines this future policy without authorizing rollout.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| Apply all five open review findings as design requirements or recommendations. | Omit readiness, coverage, isolation or recovery detail. | Steps 1 and 3: the additions complete the existing comparison and recovery scope without executing it. No finding was rejected or skipped. The proposed operating choices remain open below. |
| Require complete validated coverage before baseline reuse. | Treat the current clean-round verdict or an assumed `cleanBase` field as sufficient. | Step 3 qualifies step 2's `951-holistic-base-last-clean-check`: [review 1](logs/1236-build-verify-narrower/design-review-1.md) cites `ledgers/status.ts:1081`, Build Step 10 and `commands/workflow/status.test.ts:1227`. Current source, rather than the older named output, decides eligibility. |
| Register visible history, isolation boundaries and repeat counts before measurement. | Share later history or choose reruns after seeing outcomes. | Step 1 excludes hindsight-contaminated evidence. Step 3 follows [review 1](logs/1236-build-verify-narrower/design-review-1.md) and [spike claim 5](logs/1236-build-verify-narrower/design-spike.md); neither demonstrates replay readiness. |
| Keep both production scopes full pending separate evidence and approval. | Enable from design inspection, estimates or aggregate savings. | Step 3: the supplied issue and acceptance draft require real comparative evidence, with additional post-challenge requirements. No trial was executed. |
| Recommend one existing verifier with engine-selected evidence. | Orchestrator-selected paths; a new verifier role. | Step 6, Engine over agents: identity, chronology and selection have one right answer. Architecture step 3 supports CLI mechanics and agent judgment; no empirical savings is claimed. |
| Recommend gap/diff/impact review as the first candidate; keep complete criterion screening as an alternative. | Declare either inherently safer or cheaper. | Step 7 leaves the empirical choice open: neither dominates on demonstrated coverage and completion cost. The recommendation avoids recurring full inventories; Quality code out constrains either candidate. |
| Preserve first group and first feature reviews, fixed settings, safeguards, gap format and Decision Pause. | Narrow first checks, skip holistic review, change models or relax tests. | Step 1 excludes these departures from input scope and existing contracts. Test-scope decisions do not establish semantic review safety. |
| Follow Q1: expand immediately, require the result and count its entire cost. | Ask routinely or allow a bounded PASS despite uncertain impact. | Step 2 follows the manager assumption; step 6, Runs finish unattended, supplies its stated rationale. It is not owner acceptance. |
| Follow Q2: qualify each type independently and retain full scope on inconclusive evidence. | Adopt both from a pooled result. | Step 2 preserves the manager assumption; step 3 of Decision order confirms distinct issue requirements and the routing dependency. |
| Follow Q3: retain the draft narrative and acceptance structure. | Treat the draft as owner approved or discard it. | Step 2 preserves its manager provenance. No assumption is overridden. |
| Expand success criterion 1 to retain the first whole-feature review explicitly. | Mention only first group reviews. | Step 3: current Step 10 establishes all-group coverage before any post-challenge baseline can be reused. This clarifies the acceptance draft's incomplete boundary. |
| Clarify criterion 2 as conditional; add exact evidence retention and complete fix history. | Narrow immediately or use only the last fix commit. | Step 3: the issue requires measurement first; the lenses identify stale evidence and dropped gaps as correctness failures. |
| Expand criterion 3 and edge cases with independent contexts, adjudication and real previously missed cases. | Use full-review agreement or hindsight-informed reports. | Step 3: the issue requires independently checked behavior and real comparative evidence. The additions make the draft's measurement claim assessable. |
| Expand criterion 5 with absolute cost and comparable exposure. | Declare success from spend share alone. | Step 3: the required lower share without downstream regression cannot be established if its denominator or build mix hides increased cost/failures. |
| Preserve clean-baseline, run-specific filenames and allowance semantics. | Advance from a failed review or reset limits on expansion/resume. | Step 2: `951-holistic-base-last-clean-check`, `951-holistic-file-names-carry-run`, `951-build-holistic-allowance-every-limit-2` and `1001-decisions-route-owns-pause-routing` in the supplied related decisions. |
| Use current checkout routing until separately changed; do not import ledger sub-step numbers. | Treat the shared-remediation decision as already executable. | Step 3 confirms current Step 10 still contains holistic remediation, departing from step 2 pointer `1000-step-9-shared-verify-and-holistic-remediation` where it describes a different state. No unrelated routing repair is proposed. |
| Require truthful retained-coverage semantics before production narrowing. | Copy old task IDs/group counts to manufacture PASS. | Step 1 rejects incorrect reporting; step 3 confirms current verifier `Tasks` and all-group PASS contracts. Open question 2 recommends the future contract, subject to confirmation. |
| Keep gate-first routing as a separate post-challenge prerequisite. | Implement it here or infer readiness from measurement. | Step 1 preserves ownership; step 3 cites input #1271 and current Step 10 ordering. Group evidence remains independent. |
| Specify the later trial without executing it or creating tooling. | Switch provider, spend on trials now or substitute model estimates. | Step 1: newest session instructions authorize design only and separate trial coordination. |

## Approaches Considered

<!-- prettier-ignore -->
| Approach | Verdict | Why |
| --- | --- | --- |
| Existing verifier with engine-selected prior evidence and gap/diff/impact review | KEPT | Recommended candidate. Step 6, Engine over agents, selects mechanical ownership; step 7 leaves its empirical coverage/cost choice open. |
| Complete criterion and documentation screening, then affected implementation review | KEPT | Strong alternative from the long-term and risk lenses. Step 7: broader orientation may catch dependencies but costs recurring reads; no evidence yet decides. |
| Select repeat inputs in workflow prose using the same helper | MERGED | Exact-path input selection is retained; deterministic chronology belongs in the existing engine. Step 6, Engine over agents and Runs finish unattended, favors fewer routine recovery decisions. |
| Automatic expansion and reconstructable evidence | MERGED | Additive premortem mitigations apply to both candidates, rather than forming a separate review approach. Step 1 excludes unsupported passes; step 2 follows Q1. |
| Full review as control and fallback | KEPT | Step 3: current safeguards and incomplete comparative evidence require it. |
| A new role, permanent full-plus-narrow review or durable dependency graph | REJECTED | Step 1 excludes extra tooling and duplicated scope; step 3 finds existing surfaces for the capability. Temporary paired trial arms are distinct from permanent production architecture. |

## Trade-offs Accepted

- The recommended evidence-led candidate reduces recurring reads when a fix has bounded impact, but relies on semantic dependency discovery. Full fallback protects uncertainty and can remove the saving; that outcome is measured rather than hidden.
- Complete criterion screening keeps every earlier obligation visible, but adds recurring input and classification work. Its broader orientation can still be shallow; the same evidence and expansion rules apply.
- Engine selection adds work to existing coordination and report validation, but reduces repeated path selection and resume repair by orchestrators. No second service or maintained impact map is needed.
- Relevant initial logs reduce reading cost while retaining source access. Applicability decisions and expansion cost remain visible, and trimming cannot remove active decisions or unresolved gaps.
- A paired, fixed-model trial incurs extra evaluation cost and delays adoption. It isolates scope and provides evidence unavailable from quiet reports or projected token savings.

## Risks & Open Questions

- No trial results, measured savings or adoption authorization exist in this draft. Both scopes remain full. Zero observed misses in a limited corpus cannot establish a universal regression guarantee.
- The supplied input has no settled owner answers. Q1–Q3 remain manager assumptions with the provenance recorded in Decisions; no departure is proposed.
- A reconstructable stale-documentation candidate is the [historical holistic report](logs/1169-cut-hardening-stops/build-plan-verify-holistic-1-3.md), which reports later Tasks 17 and 14 contradicting earlier changelog/provider statements. Its graph drift is a separate mechanical failure. Verify original snapshots and challenge provenance before using it as a post-challenge case; this candidate supplies no trial result.
- Large shared-contract changes may force frequent expansion; report reason, affected groups and completion tokens. Missing history, unexplained plan changes or revisions to earlier obligations, rebases and intervening merges restore full review rather than reusing a misleading diff or stale counts. This also addresses the supplied cross-feature diff incident #1298.
- Handover requires evidence paths, revisions and coverage reasoning another operator can reconstruct. Missing provenance restores full review; a short summary never replaces the underlying source.
- Independent adjudication, exact usage records and representative real snapshots depend on later coordination. Missing records make the relevant comparison inconclusive. The routing work remains a separately verified prerequisite, regardless of trial outcome.
- [The spike](logs/1236-build-verify-narrower/design-spike.md) leaves all five substantive claims BLOCKED, with no DISPROVEN claim and no design impact. Claim 1's retained-coverage lifecycle proof belongs to question 2; claims 2 and 3's independent coverage/cost comparisons and routing proof follow the settled adoption assumption; claims 4 and 5's exact accounting and isolated real-case reconstruction follow the settled readiness assumption. The local probes establish only current verifier-before-gate ordering, the documented usage estimate and availability of candidate files/commit objects. They establish no safe retained coverage, coverage equivalence, savings, exact accounting or replay readiness.

- **Settled adoption assumption — When should either scope be adopted after measurement?** Consider each scope separately only after complete real cases show zero missed confirmed defects and lower completion tokens, with all prerequisites met. Adoption needs separate approval. Step: 3. Evidence: [settled questions](logs/1236-build-verify-narrower/design-settled-1.md), citing `design-input-1.md:146`. This settles the conditions for consideration, not activation; an owner answer overrides it.
- **Settled recovery assumption — How should an interrupted wider review resume without losing its obligation?** Persist the full review obligation before expansion and resume it until complete within existing limits. Require a full restart if the evidence is uncertain. Step: 6, Runs finish unattended. Evidence: [settled questions](logs/1236-build-verify-narrower/design-settled-1.md), `goal:Runs finish unattended`. Recoverable state preserves full coverage without manual reconstruction or routine restarts; an owner answer overrides it.
- **Settled restoration assumption — What should happen when later weekly evidence is missing or a verifier miss is confirmed?** Restore full review immediately for the affected type and require the designated maintainer to verify the restoration before narrowing can resume. Step: 6, Runs finish unattended. Evidence: [settled questions](logs/1236-build-verify-narrower/design-settled-1.md), `goal:Runs finish unattended`. Full verification protects coverage while builds proceed during recovery; an owner answer overrides it.
- **Settled readiness assumption — When is the later comparison ready to schedule?** Require exact complete usage records, isolated real cases with independent outcomes and preregistered repetitions within separately authorized resources. The comparison remains unscheduled. Step: 3. Evidence: [settled questions](logs/1236-build-verify-narrower/design-settled-1.md), citing `design-input-1.md:24`. Estimates and unverified historical snapshots cannot establish total completion tokens or actual missed defects; an owner answer overrides it.

- **Open question 1: Which candidate should the separately coordinated trial evaluate first?**

  A) Follow prior gaps and fix effects, expanding on uncertainty — fewer initial reads, with dependency discovery to validate.

  B) Screen every criterion and documentation obligation first — broader orientation, with higher recurring read cost.

  Recommended: A — step 7, because neither has measured dominance; it avoids recurring inventories while preserving full fallback. Quality code out remains the adoption constraint.

  Default if unanswered: Prepare A as the candidate; keep production full and execute no paid trial without separate coordination.

- **Open question 2: How should a future passing report represent earlier evidence that still applies?**

  A) Distinguish checks made now from retained evidence and validate complete coverage from both — supports narrowing, but changes the meaning consumed at task ticking and holistic completion.

  B) Require every passing report to freshly recheck every task and group — preserves today's reporting semantics, but prevents the intended scope saving.

  Recommended: A — step 7 recommends explicit retained coverage because neither option establishes measured end-state dominance yet. Step 1 forbids fictitious coverage under either choice. The proposed contract keeps the existing machine headers, uses existing report body sections for fresh/retained/unresolved coverage and rejects unsupported unions. Before implementation, trace every reader through resume, no-plan conversion, group and holistic loops, remediation, task ticks and Decision Pause, and update validation and all host renders together. Before activation, exercise unexplained plan changes or revisions to earlier obligations, multiple fix rounds, missing reports and resume across every host render. Spike claim 1 remains BLOCKED until those lifecycle checks prove complete, truthful coverage.

  Default if unanswered: Preserve current report semantics and full production verification. Trial observations cannot tick tasks or satisfy the current all-group PASS rule.

## Suggested Workstreams

These are suggested future units of work. This phase delivers the organised design only. None authorises implementation, a paid trial, a provider change, rollout or a new tracker issue. Plan boundaries follow distinct deliverables and approval/rollback boundaries. Existing full verification remains the production behavior until the applicable evidence and separate approval exist.

### WS-1: Applicable evidence and complete comparison selection

#### Scope

Extend existing engine coordination to bind the active run, attempt, plan revision, reviewed/current revisions, prior reports, full comparison range, unresolved gaps, planned checks and decision sources. Cover post-fix evidence chains across multiple rounds and post-challenge selection from the last applicable clean whole-feature review. Validate full task/group coverage independently of the current clean-round predicate; do not assume an existing `cleanBase` output. Select exact initial log paths while retaining access to original evidence and unchanged affected callers or documentation.

Apply the two plan checks in Architecture to every revision. Include every validated challenge addition in fresh review and retain earlier obligations only with applicable evidence. Reject missing, contradictory, truncated, stale, non-ancestor or intervening-merge evidence. An unexplained edit or any change to an earlier criterion requires full review, even alongside a valid new group. Preserve first reviews, run-specific report names and current routing. This covers the Architecture selection boundary, selected-context data and baseline decisions, including the qualified historical decision pointers.

#### Requires

[]

#### Rationale

Identity, chronology and path selection belong together in existing engine commands. Their output defines the evidence that reporting and review consume.

### WS-2: Truthful coverage and mandatory full-review recovery

#### Scope

Resolve open question 2 before changing its contract and validate the settled recovery assumption before activation. Specify fresh, retained and unresolved/invalidated coverage in existing report bodies, with source revisions and applicability reasons. Trace task ticks, all-group PASS, report validation, `steps finish`, resume, no-plan conversion, group/holistic remediation and Decision Pause together. Preserve machine headers, gaps, `Loosened`, status events and allowance accounting; observational trial output cannot satisfy today's production PASS contract.

Bind the pending full-expansion obligation to the proposed run/attempt/invocation identities, revisions, range, source paths, reason, required scope and destination report. Persist before expansion, emit the existing diagnostic prefix, and require a complete applicable full result before clearing it or continuing. Validate repeated fixes, missing reports, plan changes and interruptions without extra attempts, accepted gaps or routine recovery pauses. Restart full review when the evidence is uncertain. This owns spike claim 1's blocked lifecycle proof and the coverage/recovery data-model entities.

#### Requires

[WS-1]

#### Rationale

Coverage claims and recovery are one correctness contract: retaining evidence cannot permit an unfinished wider review to pass.

### WS-3: Disabled repeat-review candidate across hosts

#### Scope

Extend the shared verifier and workflow sources with prior-gap/complete-diff/affected-behavior review and exact applicable initial inputs. Cover earlier criteria, cross-group contracts, unchanged documentation, unresolved gaps and immediate full expansion on uncertainty. Preserve full first group and first whole-feature reviews, existing models/effort, mechanical gates, final tests, challenges, test-first evidence, approval permissions and Decision Pause. Keep complete criterion/document screening as the open-question-1 alternative and retain Q1–Q3's manager-assumption provenance.

Align selectors, report consumers, workflow/prompt catalogs and generated Claude, OpenCode, Codex, Cursor and Antigravity renders in one change. Validate the coverage/recovery lifecycle on every host render before any activation. Respect canonical source ownership, untrusted-input boundaries and exclusions on secrets/consumer identifiers. Deliver disabled candidate support only, with no new role, service, dependency catalog, telemetry tooling or unrelated routing change. All design decisions and accepted trade-offs concerning candidate behavior and source integration fall here or in WS-1/WS-2.

#### Requires

[WS-1, WS-2]

#### Rationale

Prompt behavior, selection and every coverage consumer must agree before the candidate can be evaluated safely. WS-1 through WS-3 share one plan because these interfaces cannot ship as an active partial contract.

### WS-4: Usage and real-case replay readiness

#### Scope

Under separate future coordination, establish the settled readiness assumption's evidence using existing artifacts only. Validate exact main/subagent usage, retries, cache categories, expansion and arm attribution; the documented character estimate cannot substitute for counts. Reconstruct original real snapshots, plans, decisions and challenge provenance for local correction, earlier-criterion break, clean control, cross-group regression and stale documentation, including previously missed cases where reconstructable. Assess the historical documentation candidate without treating available objects as proof of readiness.

Register the visible-history manifest, allowed ancestor objects, original uncommitted evidence, separate replay repositories/report directories and checks excluding later refs, shared object stores, alternates and adjudication access. Register positive repeat counts, execution order and interruption treatment before scheduling. Keep usage and replay readiness BLOCKED when evidence is incomplete. This covers spike claims 4 and 5, privacy boundaries and the comparison-record identity fields. It grants no paid-trial or provider-switch authority.

#### Requires

[]

#### Rationale

Measurement validity is an independently reviewable deliverable with a later coordinator and its own readiness stop. Its evidence can be prepared independently of candidate implementation.

### WS-5: Separately authorised paired comparison and independent qualification

#### Scope

After separate trial-resource authorisation and readiness, compare current full scope with the selected candidate using identical real starting snapshots, Opus 5.5 high, equivalent original evidence and isolated contexts. Alternate order, freeze findings before sharing outcomes, and let each arm repair independently to registered completion criteria. Obtain independent behavior, contract and documentation assessment, including defects both reviewers missed; classify confirmed regressions and unnecessary repeats without treating agreement as truth.

Record every scheduled repeat, interruption, abandoned run and retry. Report initial detection and final delivered behavior separately, with expansions, extra rounds, exact completion tokens, total spend, adjudication overhead and shared-cost allocation. Include selection, screening, rereads, full fallback and later reviews. Judge each review type independently under the settled adoption assumption: complete evidence, zero confirmed verifier misses and fewer paired completion tokens. A downstream catch remains a verifier miss; missing categories, usage or adjudication retain full scope. Cover spike claims 2 and 3 without claiming universal safety from a small corpus.

Post-challenge qualification additionally requires separately delivered, demonstrated gate-first routing from #1271. Record that external prerequisite as unmet until proven; implementing it is outside these workstreams. Group-review assessment can finish independently. This delivers evidence and a per-type qualified, nonqualifying or inconclusive conclusion, not adoption approval.

#### Requires

[WS-3, WS-4]

#### Rationale

The arms share one registered experiment and independent assessment method. Separate per-type results preserve independent qualification without duplicating measurement ownership or authorising a rollout.

### WS-6: Conditional post-fix rollout and restoration

#### Scope

Following qualifying post-fix evidence and separate approval, enable only the post-fix scope whose reporting/recovery contract has been validated. Apply the settled restoration assumption for this type. Name the weekly-report maintainer and exact full-scope restoration revision. Compare spend share, absolute tokens/cost, comparable build exposure and downstream challenge/test failures in existing weekly reports.

Restore full group review immediately on a confirmed verifier miss, incomplete evidence or an adverse unresolved trend. Record trigger, affected type, evidence, revision and pending runs; have the maintainer restore the approved revision and verify the next affected review completes with full inputs/report before any reconsideration. Missing qualification, operating approval or monitoring evidence leaves group reviews full. This owns the post-fix portion of success criterion 5 and its rollout/rollback risk.

#### Requires

[WS-5]

#### Rationale

Post-fix activation has its own evidence, approval and restoration boundary. It neither qualifies nor depends on adopting post-challenge narrowing.

### WS-7: Conditional post-challenge rollout and restoration

#### Scope

Following qualifying post-challenge evidence and separate approval, enable that scope only after the retained-coverage/recovery contract and externally delivered #1271 gate-first routing are demonstrated. Preserve full initial whole-feature review and review between challenge rounds; leave option D deferred. Apply the settled restoration assumption for this type and name its weekly-report maintainer and exact full-scope restoration revision before activation.

Apply the existing weekly evidence and restoration policy to post-challenge spend share, absolute cost, comparable builds and downstream failures. Record restoration provenance and require the next affected review's completed full report before reconsidering narrowing. Missing evidence, routing readiness or approval leaves holistic reviews full. This owns the holistic portion of success criterion 5 and its independent rollout/rollback risk.

#### Requires

[WS-5]

#### Rationale

The holistic scope has an additional external prerequisite and can remain full while post-fix review changes, so it has a separate deliverable and approval boundary.

## Suggested Plans

Each plan represents one possible future filed issue; this decomposition files none. External #1271 is a prerequisite recorded in WS-5/WS-7, not an additional plan or permission to implement routing here. Unanswered operating choices retain the full-review defaults stated above.

### P-1: Disabled candidate and complete coverage lifecycle

#### Deliverable

A coherent, disabled repeat-review candidate spanning deterministic evidence selection, truthful coverage, mandatory full expansion/recovery and all host renders. Resolve the reporting choice before implementation and validate the settled recovery assumption before activation; production verification stays full. These workstreams share a same-change contract and cannot be activated independently.

#### Covers

[WS-1, WS-2, WS-3]

#### Requires

[]

### P-2: Comparison readiness evidence

#### Deliverable

An assessable usage reconciliation and isolated real-case/repeat manifest in existing artifacts, or explicit blockers that keep the comparison unscheduled. Scheduling resources and paid-trial authorisation remain separately coordinated.

#### Covers

[WS-4]

#### Requires

[]

### P-3: Controlled comparison with separate per-type conclusions

#### Deliverable

After separate authorisation, a completed paired comparison and independent assessment with complete cost/outcome accounting and a separate qualification conclusion for each review type. An inconclusive type remains full; absent routing proof prevents post-challenge qualification without blocking the group-review conclusion. No rollout ships in this plan.

#### Covers

[WS-5]

#### Requires

[P-1, P-2]

### P-4: Approved post-fix adoption with verified restoration

#### Deliverable

An independently approved post-fix rollout backed by qualifying evidence, a named monitoring owner and a verified full-review restoration procedure. Without qualification and approval, this deliverable remains deferred and production group review stays full.

#### Covers

[WS-6]

#### Requires

[P-3]

### P-5: Approved post-challenge adoption with verified restoration

#### Deliverable

An independently approved post-challenge rollout backed by qualifying evidence, demonstrated external gate-first routing, a named monitoring owner and a verified full-review restoration procedure. Without any prerequisite, this deliverable remains deferred and production holistic review stays full.

#### Covers

[WS-7]

#### Requires

[P-3]
