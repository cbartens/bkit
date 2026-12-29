## Session Prompt — this run's, newer than everything below

/bkit-build #1236 publish=false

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

## Issue comment — posted 2026-12-22T03:29:24.000Z

**Answered: Q54 A — Approve the exact listed disabled P-1 candidate and enforcement edits only, by owner in the worker chat, 22 December 2026 at 03:53:27 UTC.**

[#1236 — Build verify: narrower re-checks and post-challenge holistic checks](https://github.com/cbartens/bkit/issues/1236)

### Q54 — Approve the disabled implementation for P-1 only?

[Q34 A](https://github.com/cbartens/bkit/issues/1236#issuecomment-7934563712) authorized planning only. The reviewed plan at `b6107d422` uses a real example. After a fix changed status handling, the existing parsing evidence could still apply. Changing the earlier parsing requirement, even temporarily, would require a full review.

The plan’s default starts with the gaps and effects of the fix. Any uncertainty expands to full review. That settles the design assumption. No comparison has been scheduled and we have no measured savings yet.

**A) Approve only the listed disabled candidate and enforcement changes** — enables P-1 implementation while production verification remains full.

**B) Request a revised file-level proposal** — delays implementation and allows a narrower authorization.

**Recommended A** under Decision order step 1. The candidate can be exercised inside the existing test fixture. No new command, service, tracking store, agent approval or production switch is needed. The only additional checks keep an experimental report from marking real work complete and ensure interrupted full reviews resume. Five tasks and 23 tests fit one group. Independent review passed after the generated-file list was corrected.

The Sensitive files rule reserves this exact list for you. No trial, rollout, gate reordering, new retries, budget changes or production use. Stop before an additional protected edit or a need for new storage. Leave Gate 1 pending without a reply. This decision covers the listed implementation only.

<details>
<summary>Exact protected changes and checks from the reviewed plan</summary>

**Sensitive-file changes:** Pending owner approval. Approve only the following P-1 edits and their generated copies. Keep the candidate disabled. Every production group and holistic review stays full. Candidate evidence cannot tick tasks or complete production verification. Q34 A covers planning only.

**Source and registry edits**

- Tasks 1 and 3 extend `.bkit/core/engine/commands/workflow/context.ts` to select evidence across the complete revision range and persist a pending full review in existing artifacts before expansion.
- Tasks 2 and 3 extend `.bkit/core/engine/commands/workflow/steps.ts` to validate complete fresh and retained coverage at its actual revisions, isolate candidate reports and block continuation until required full review finishes.
- Task 2 updates `.bkit/core/engine/commands/workflow/tasks.ts` to reject candidate evidence when ticking production tasks.
- Task 3 updates `.bkit/core/engine/commands/workflow/status.ts` to resume pending full review first or restart full on uncertainty within the existing attempt budget.
- Task 4 updates `.bkit/core/prompts/bkit-build-plan-verify.md` to distinguish fresh checks from retained evidence, inspect affected contracts and docs, and require completed full review on uncertainty. Preserve headers, gaps, verdicts and `Loosened` handling.
- Task 4 updates `.bkit/core/workflows/bkit-build.md` to carry the disabled handoff and recovery through resume, no-plan conversion, group and holistic remediation and completion. Preserve production dispatch, gate order and decision pauses.
- Task 4 updates the verifier description in `.bkit/core/.bkit/prompts.md` and the Build Steps 8 and 10 entries in `.bkit/core/.bkit/workflows.md` to match those contracts.

**Protected test edits**

- Tasks 1–4 extend `.bkit/core/engine/commands/workflow/review.integration.test.ts` with 19 cases covering selection, coverage, completion isolation, recovery and compatibility.
- Task 4 extends `.bkit/core/engine/install/modules/index.integration.test.ts` with one installed lifecycle case across all five hosts.
- Task 4 extends `.bkit/core/engine/render/hosts.test.ts` with three cases covering production isolation, actual source revisions and mandatory recovery.
- Preserve existing production assertions. Limit adjustments in these three files to affected fixtures and assertions that mislabel retained evidence as fresh. Keep the planned-test lock and red proof requirements. Any additional protected edit needs separate approval.

**Generated copies only**

Build each changed engine source with `pnpm build` and include its output in the same commit. The only planned outputs are `dist/commands/workflow/context.js`, `dist/commands/workflow/steps.js`, `dist/commands/workflow/tasks.js` and `dist/commands/workflow/status.js`. In Task 5 run `pnpm tsx .bkit/core/engine/cli.ts upgrade` once to regenerate `.bkit/prompts.md`, `.bkit/workflows.md` and these installed copies from the approved sources.

<!-- prettier-ignore -->
| Host | Verifier prompt | Build workflow |
| --- | --- | --- |
| Claude | `.claude/agents/bkit-build-plan-verify.md` | `.claude/commands/bkit-build.md` |
| Codex | `.codex/agents/bkit-build-plan-verify.toml` | `.agents/skills/bkit-build/SKILL.md` |
| Cursor | `.cursor/agents/bkit-build-plan-verify.md` | `.cursor/commands/bkit-build.md` |
| OpenCode | `.opencode/agents/bkit-build-plan-verify.md` | `.opencode/commands/bkit-build.md` |
| Antigravity | `.agents/plugins/bkit/agents/bkit-build-plan-verify.md` | `.agents/plugins/bkit/skills/bkit-build/SKILL.md` |

Task 4 checks both source basenames with `pnpm instructions:show --file` before editing. Limit `.bkit/instructions.md` to the matching `bkit-build` and `bkit-build-plan-verify` Local Instructions and their generated coverage references. Keep the wording local to each source. Preview with `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, run `pnpm instructions:sync` only for expected drift and verify a clean recheck. Preserve shared clauses, other carriers and `.bkit/core/engine/tools/instructions.test.ts`.

Task 4 reviews the tracker-independent Build render diff in `.bkit/core/engine/render/trackers.test.ts`. Refresh only `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` for that suite's Build baseline case with Vitest's scoped snapshot update. Rerun the unchanged suite without updating. Reject unrelated snapshot changes. This refresh adds no matrix test.

Task 5 includes the regenerated `.bkit/version` manifest. Allow only changed `canonicalHashes` values for the two installed registries and the seven tracked mirrors above (both Claude, Cursor and OpenCode copies and the Codex verifier). Verify each against the regenerated file. Keep the key set, `pinnedVersion`, `claudeAllowDerived` and unrelated hashes unchanged. Exclude unrelated generator output.

Task 5 documents the existing record fields in `docs/data-schema.md`, diagnostic reasons in `docs/observability.md` and coverage in `docs/testing.md`. Verify all generated copies against their sources. Keep host model pins, high effort, 100 turns, tools, permissions, hooks, environment, CI and `package.json` unchanged. The existing caps remain five tasks and 25 tests per group, ten tests and three test files per task.

Keep the existing workflow audits in `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` and `.bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts` unchanged. Check the prompt and workflow against them through the existing suite. Task 5 still requires `pnpm bkit:gate:static-unit-integration`, `bkit check` and the scratch-consumer checks.

</details>

Reply in the local **plan 1236 · Evidence for narrower verification** chat.

```text
Q54 A
```

```text
Q54 B
```

## Issue comment — posted 2026-12-22T05:30:31.000Z

[#1236 — Build verify: narrower re-checks and post-challenge holistic checks](https://github.com/cbartens/bkit/issues/1236)

The plan landed on local `dev` at `c864a31583b3e365e734776e70f0dc653efc59ff`. The issue stays open for build.

Five tasks and 23 planned tests cover a disabled candidate. The planning default follows prior gaps and fix effects first, expanding to a full review on uncertainty or a change to an earlier requirement. No evidence yet shows either candidate is better. [Q54](https://github.com/cbartens/bkit/issues/1236#issuecomment-7935757370) covers the specified file inventory only. The build must still satisfy its first approval gate. Production retains full verification. No comparison, rollout or production narrowing is approved.

The independent review passed. The integrated tree matches the local squash commit. All changed ledgers retained both histories in order. Plan formatting, table checks and the 153-file prose check passed. No implementation, push or remote CI run in this landing.

## Issue comment — posted 2026-12-22T10:41:34.000Z

[#1236 — Build verify: narrower re-checks and post-challenge holistic checks](https://github.com/cbartens/bkit/issues/1236)

### Q63 — Confirm the naming, coverage semantics and exact Q54 inventory for the disabled candidate?

[Q54 A](https://github.com/cbartens/bkit/issues/1236#issuecomment-7935757370) approved the file inventory. The broader `Breaking Changes confirmed` box on line 198 is unchecked. A newer comment triggered Step 4. The plan converter must clear an unconfirmed list. The managed-run rule `prompt:plan-confirmation-boxes` reserves the checkmark to you. The worker stopped before changing the list.

The plan distinguishes fresh checks from retained evidence. The candidate remains disabled and cannot mark production work complete. Production still checks everything. Five tasks and 23 planned tests passed plan validation. No implementation has started.

**A — Confirm and resume conversion with the inventory intact. Production verification stays full. The separate plan review remains pending.**

**B — Stop and leave the plan unchanged.**

**Recommended A under Decision order step 2.** It keeps the scope approved in Q54. No trial, rollout, permission or attempt changes. A narrower future improvement would preserve the approved inventory as reference material until the owner confirms the plan.

For A, review lines 150–198 in the feature worktree’s `docs/plans/202612/1236-build-verify-narrower-plan.md`, tick only the confirmation at line 198 yourself and save. Then reply in [build 1236 · Build verify: narrower re-checks and post-challenge holistic checks](codex://threads/01a29d53-51fe-7051-8f75-75a5f38aafc2). Without a reply the worker waits.

```text
A
```

```text
B
```

## Issue comment — posted 2026-12-22T23:36:52.000Z

**Answered: A — Keep the delegated edit for line 198 and proceed to the separate plan review only, by owner, 22 December 2026 at 23:40 UTC.**

[#1236 — Build verify: narrower re-checks and post-challenge holistic checks](https://github.com/cbartens/bkit/issues/1236)

### Q73 — Retain the owner-directed checkmark and continue to plan review?

[Q63](https://github.com/cbartens/bkit/issues/1236#issuecomment-7947591422) settled the disabled candidate’s naming, coverage and exact inventory. You directed the manager to mark line 198. The worker verified the one-byte edit against `43fafb12b` and preserved it uncommitted. The installed `prompt:plan-confirmation-boxes` rule reserves the mark for the owner. The worker needs your exception directly in its chat before committing the delegated mark.

**A — Retain the delegated edit for this one item. Recommended under Decision order step 2.** This carries out your direction. Production verification stays full and the plan review stays separate.

**B — Hold.** Leave the mark uncommitted and the build paused. The worker waits without your reply.

Reply in [the build chat](codex://threads/01a29d53-51fe-7051-8f75-75a5f38aafc2).

```text
Yes. Keep and commit the manager-entered checkmark on line 198 as my one-time exception. Proceed to the separate plan review only.
```

```text
Hold.
```

## Issue comment — posted 2026-12-22T23:42:38.000Z

**Answered: A — Accept only the disabled candidate plan. Full production verification stays in place. No trial, rollout or new tracking, by owner, 22 December 2026 at 23:44 UTC.**

[#1236 — Build verify: narrower re-checks and post-challenge holistic checks](https://github.com/cbartens/bkit/issues/1236)

### Q76 — Accept the disabled candidate plan for implementation?

[Q73](https://github.com/cbartens/bkit/issues/1236#issuecomment-7972024008) confirmed the inventory only. The [Step 4 summary](https://github.com/cbartens/bkit/issues/1236#issuecomment-7972027101) asks separately whether to build the candidate. It checks earlier gaps and the effect of fixes first, then expands to full review if uncertain. Every production check stays full. If the existing reports cannot save and resume pending reviews, the worker must return to you before adding tracking. Only the owner may accept a plan under `ask:build.plan`.

**A) Accept — The build proceeds with five tasks and 23 planned tests. No trial or rollout is authorized.** Recommended under Decision order step 5. This keeps production coverage intact while preparing the comparison.

**B) Stop — The run stops and hands over. The next run resumes here.** Without a reply the worker waits.

Reply in [the build chat](codex://threads/01a29d53-51fe-7051-8f75-75a5f38aafc2).

```text
Q1 A — Accept the disabled candidate plan only. Keep production verification full. No trial, rollout or new tracking.
```

```text
Q1 B — Stop.
```

## Issue comment — posted 2026-12-23T06:10:48.000Z

> **Answered 24 December 2026 by the owner in the manager chat: "Q89 A".** Recorded; relayed to the #1236 build when it resumes, after the manager's plan check against current dev.

[#1236 — Build verify: narrower re-checks and post-challenge holistic checks](https://github.com/cbartens/bkit/issues/1236)

### Q89 — Keep the group gate and correct when one test expects progress?

The disabled candidate at `e826c0174` has 23 locked cases. The last two focused checks each passed 14 of 15. The remaining case, `only applicable completed full report clears pending expansion`, rejected five invalid reports and accepted the matching one. The pending marker cleared. Then [line 693 of the test](/Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower/.bkit/core/engine/commands/workflow/review.integration.test.ts#L693) expected the build to leave verification immediately.

[The existing workflow](/Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower/.bkit/core/engine/commands/workflow/step-table.ts#L457) waits for the group gate as well. The fixture never supplied that result. The earlier red was a missing function. It did not prove the timing assertion. No production routing change or edit to a locked case was made. The current working diff has 1,002 additions in six files including the log. Another full run cannot fix this conflict.

**A — Keep both checks and correct the fixture through the workflow. Recommended under Decision order step 1.** Preserve the pending-marker, identity, rejection and row-count assertions. Require recovery to clear while the build remains at verification. Supply a passing group gate in this test’s disposable history, then keep the existing assertion that the build advances. The existing step-table tests already use this sequence.

The manager must stop on a change in expected behavior. This answer approves only the timing clarification in Task 3 and its matching matrix entry and the named case’s fixture through the normal verification decision and test writer. Keep the original red evidence, same name and file, all assertions, and all 22 other cases intact. Require the type check, adjacent cases together and full verification. Stop if a separate owner-only exception or sign-off is required, the writer cannot isolate that case, or a new tracking mechanism is needed. No direct edit to a locked test, fabricated live gate, waived check, extra attempt, trial or rollout.

**B — Hold.** Preserve the evidence and leave the candidate paused. This is the default without a reply.

Reply here in the manager chat. The weekly cutoff remains in force.

```text
Q89 A
```

```text
Q89 B
```

## Plan — docs/plans/202612/1236-build-verify-narrower-plan.md — last committed 2026-12-22T23:36:36.000Z

<!-- bkit:anchor
baseSha: 36fd28bc74199899191833d2d8428672d4d149bb
baseRef: origin/dev
designPath: docs/plans/202612/1236-build-verify-narrower-design.md
designBaseSha: 36fd28bc74199899191833d2d8428672d4d149bb
bkitVersion: 6.3.0
bkitLatest:
-->

Verdict: PASS

<!-- verdict:end -->

# Build verify: narrower re-checks — P-1 Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.
>
> **Rules:** Plan P-1 WS-1–3 only. Production verification stays full. Owner confirmation and exact sensitive-file approval remain unchecked until recorded.

## Context

**Workstream dependencies:** WS-1 has none; WS-2 requires WS-1; WS-3 requires WS-1 and WS-2. P-1 has no prerequisite plan.

The existing #1237 Group 1 review provides an ordinary post-fix case. `docs/plans/202612/logs/1237-shared-findings-engine/build-plan-verify-1-1.md` accepted Task 1 and found two gaps in Tasks 2–3 at reviewed revision `94b89c28ea15cecebc1b0c7200117161ff5a5e8c`. The remediation at `eeb63d1aa174611b976a2728f51597e39ffc1c69` fixed status binding and review-command integration; `build-plan-verify-1-2.md` in that directory records the subsequent full PASS. The exact revisions come from that run's `status.jsonl` rows 86 and 99. The full intervening range contains commits `4147e0f6078d78486b4f5a3b23a73abc5059d76a` and `eeb63d1aa174611b976a2728f51597e39ffc1c69`.

For disabled candidate reporting, Task 1's parsing, confidence/evidence handling and deterministic merge evidence can remain attributed to the first report at `94b89c28ea15cecebc1b0c7200117161ff5a5e8c`: the range leaves those implementations and obligations unchanged. The plan changes only Task 1's checkbox, backed by the matching review. The same source file's `deriveFindingStatuses` does change, so its binding behavior and affected callers require fresh review at `eeb63d1aa174611b976a2728f51597e39ffc1c69`, together with both outstanding gaps and the complete diff, including docs and generated outputs. Retention is obligation-specific, not file-specific or a claim that Task 1 was checked again. If the earlier parsing obligation changes, including a later reversal, its evidence no longer establishes that obligation and full review is mandatory. This last branch is the design's earlier-criterion-break condition, not a claim that #1237 contained it. These records ground the example; they do not certify replay isolation or narrower-review quality.

This is the smallest coherent P-1 from `docs/plans/202612/1236-build-verify-narrower-design.md`, covering WS-1–3 only. It plans disabled candidate support in the existing engine and verifier. Q34 A authorizes planning truthful fresh/retained coverage only. Production group and whole-feature verification remain full, including every first review. Planning does not authorize runtime edits, trial execution, rollout or new tracking.

The parent design's five criteria below remain verbatim. P-1 prepares criteria 1–2 and the coverage/recovery prerequisite for criterion 4; criteria 3 and 5 require later separately authorized work. P-2 is the next separate readiness deliverable (WS-4), with exact usage reconciliation and real-case isolation evidence in existing artifacts or explicit blockers. It is neither implemented nor approved here.

**Plan caps:** `bkit.workflows.plan.tasks`: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 files per task. One group contains 5 tasks and 23 TEST FIRST tests.

**Related Issues:**

- #1236 — Build verify: narrower re-checks and post-challenge holistic checks (open) — https://github.com/cbartens/bkit/issues/1236
- #1108 — Subscription values (open, supplied reference) — https://github.com/cbartens/bkit/issues/1108
- #1197 — Most task groups fail first verify; half only on docs or missed checks (open, supplied reference) — https://github.com/cbartens/bkit/issues/1197
- #1202 — Investigate lower effort and cheaper models in workflow loops (open, supplied reference) — https://github.com/cbartens/bkit/issues/1202
- #1092 — Manage: Future Releases milestone (open, supplied reference) — https://github.com/cbartens/bkit/issues/1092
- #1094 — Manage (open, supplied reference) — https://github.com/cbartens/bkit/issues/1094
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

States and abbreviated titles are the supplied input snapshot. Tracker references add no scope.

## 👤 ⚠️ Acceptance Scenario

### Narrative

As a maintainer, I want repeat reviews to cost less while still catching fixes that break earlier work or leave documentation stale. I want evidence from real changes before either kind of review narrows.

### Success Criteria

1. Every first group review and first whole-feature review retains full coverage, model and effort; all hosts preserve existing safeguards, gap reporting and decision pauses.
2. Eligible post-fix reviews assess prior gaps, the complete fix diff, associated planned checks and affected contracts or documentation. Eligible post-challenge reviews assess every new fix group and its wider effects, using only applicable initial log inputs with original evidence available for expansion.
3. A separately coordinated comparison uses identical real starting changes and Opus 5.5 high, independent review contexts and independent delivered-behavior assessment. It records missed confirmed defects, unnecessary repeat findings, extra rounds and total tokens through completion, including full expansion.
4. Each review type qualifies independently only with complete evidence, zero missed confirmed defects and fewer total tokens. Post-challenge qualification also requires demonstrated mechanical-gate-first routing. Inconclusive evidence keeps that type full.
5. After any separately approved rollout, weekly verification spend share falls without increased downstream challenge or test failures; absolute verification cost and comparable build exposure remain visible.

### Process Sketch

- WHEN the first group or whole-feature review runs → THEN it reviews full scope.
- WHEN a local correction fixes the prior gap → THEN the disabled candidate identifies newly checked work and retains applicable earlier evidence at its actual revision.
- WHEN a fix changes an earlier criterion or its impact is uncertain → THEN full review must finish before any passing result.
- WHEN a challenge adds accounted-for groups and tests → THEN every new obligation and its effects on earlier work receives fresh review.
- WHEN an earlier gap remains unresolved across rounds → THEN it remains in the selected scope.
- WHEN expansion is interrupted → THEN resume completes the persisted full obligation within existing limits.
- WHEN evidence or a review type's prerequisite is absent → THEN production remains full.

### Concrete Example

**Setup:** A maintainer has #1237's full Group 1 report `docs/plans/202612/logs/1237-shared-findings-engine/build-plan-verify-1-1.md` at `94b89c28ea15cecebc1b0c7200117161ff5a5e8c`. It accepts Task 1 and identifies two unresolved gaps in Tasks 2–3.

**Steps:**

1. The maintainer fixes the gaps at `eeb63d1aa174611b976a2728f51597e39ffc1c69` → the disabled selector binds the prior report, both exact revisions, complete intervening diff, planned checks and decisions.
2. The candidate assesses status binding, review-command integration and wider effects → its body names fresh checks at `eeb63d1aa174611b976a2728f51597e39ffc1c69` and retains only applicable parsing/merge evidence from `94b89c28ea15cecebc1b0c7200117161ff5a5e8c`, with the source report and the unchanged obligation/implementation as its reason. The existing `build-plan-verify-1-2.md` records a full PASS, not an observed candidate result.
3. If the fix changes that earlier parsing obligation, as in the design's earlier-criterion-break condition → retained coverage is invalidated and full review becomes mandatory, even if the plan edit is later reversed.
4. If that full review is interrupted → its pending obligation survives and resume finishes a full result before continuation.

**Outcome:** Existing artifacts make the evidence and fallback reconstructable. No candidate report ticks a production task or completes production holistic verification, and both production review types still run full.

### Edge Cases

The first six rows preserve the design's Key Edge Cases word for word.

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A local correction, a fix breaking an earlier criterion and a verified clean fix require real replay cases. | Candidate fixtures demonstrate the contract only; P-2 must establish real replay readiness separately. |
| Cross-group contract regressions and stale documentation require real cases, including previously missed cases with reconstructable history. An unchanged caller or document can be affected. | Review follows affected contracts and docs beyond changed paths; uncertain impact requires full expansion. |
| Missing reports, stale or non-ancestor baselines, unexplained plan changes or revisions to earlier obligations, incomplete diffs, intervening merges and uncertain impact invalidate eligibility or force full expansion. | The selector rejects reuse and gives a full-review reason. A truncated comparison cannot pass. |
| Unresolved earlier gaps remain in scope across multiple fix rounds; a later fix cannot silently drop them. | Selection preserves the full-to-current chain and every outstanding gap. |
| A full fallback must finish before passing. It preserves the existing attempt accounting, allowances and decision pauses. | Persist before expansion; only the matching completed full report clears the obligation. |
| One successful review type cannot qualify the other; an unavailable routing prerequisite keeps holistic review full. | No eligibility result or candidate report activates either production type; routing proof is external. |
| A tick is the only plan edit. | Accept it only with matching active-run evidence; a tick proves no coverage by itself. |
| A challenge adds groups, unique task IDs and test rows. | Every addition needs revision-matching findings and decisions, then fresh review. Reused IDs or modified earlier obligations force full. |
| An invalidating plan edit is reversed later. | Compare every intermediate revision and still require full review. |
| A zero-failure CONCERNS report omits a group. | It cannot establish a reusable clean baseline. |
| A coverage row is duplicated, contradictory, wrong-run, wrong-revision or unsupported. | Reject the union and require full review without ticking tasks. |
| Expansion handover is missing or a different report claims completion. | Restart full scope; do not clear the pending obligation or grant another attempt. |

### Derived Test Matrix

The Git integration fixture calls the real source CLI for production behavior and imports the candidate logic directly for comparison. The install fixture checks installed output. Unit tests exercise pure rendering. No model calls or paid trials occur. Test names below are the exact planned runner names in the corresponding task.

The first-review/production-repeat row exercises new candidate selection with explicit full-scope identity/reasons. The missing-routing-proof row exercises its new prerequisite rejection reason. The header/gap/pause row exercises new candidate coverage and pending-full bodies through existing consumers. The rendered production-contract row exercises new disabled-candidate isolation wording alongside existing scope and pins. Each requires a concrete new contract absent today; unchanged production assertions in these tests remain regression checks and are not their red trigger.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| first reviews and ordinary production repeats stay full | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 1 |
| local fix retains unchanged evidence at its original revision | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 1 |
| changed earlier obligation forces full even when later reverted | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 1 |
| validated challenge additions receive fresh coverage | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 1 |
| tick without matching active-run evidence cannot preserve eligibility | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 1 |
| missing stale nonancestor merged or partial evidence selects full | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 1 |
| complete revision-bound coverage union is observational only | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 2 |
| missing duplicate conflicting or wrong-revision coverage is refused | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 2 |
| incomplete CONCERNS baseline is not reusable | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 2 |
| unresolved gaps survive multiple fix rounds | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 2 |
| candidate report cannot tick tasks or complete production holistic verify | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 2 |
| full obligation is durable before expansion begins | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| interrupted expansion resumes full within existing allowance | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| only applicable completed full report clears pending expansion | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| uncertain handover restarts full without extra allowance | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| selected logs preserve decisions and original evidence access | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 4 |
| unchanged callers and documentation remain reachable for expansion | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 4 |
| missing routing proof cannot enable holistic narrowing | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 4 |
| disabled candidate lifecycle survives all five host renders | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 4 |
| headers gaps loosened handling and decision pauses remain compatible | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 4 |
| production full contract remains in every rendered verifier | Unit | `.bkit/core/engine/render/hosts.test.ts` | 4 |
| candidate instructions retain exact source-revision evidence | Unit | `.bkit/core/engine/render/hosts.test.ts` | 4 |
| generated candidate instructions retain mandatory full recovery | Unit | `.bkit/core/engine/render/hosts.test.ts` | 4 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** The owner has reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases and Derived Test Matrix.

## 👤 ⚠️ Breaking Changes & Naming Review

The disabled candidate distinguishes fresh checks from retained evidence in existing report bodies. Production PASS, task ticks, machine headers, role names, model and effort remain unchanged. Q34 A supplies the planning target only.

**Sensitive-file changes:** The owner replied “Q54 A” directly in this chat and approved only the listed disabled candidate and enforcement changes for later P-1 implementation (lines 154–194 at `b6107d422636d33b5ab9a77794c46f6d23fde970`). Keep the candidate disabled. Every production group and holistic review stays full. Candidate evidence cannot tick tasks or complete production verification. Q34 A covers planning only.

**Source and registry edits**

- Tasks 1 and 3 extend `.bkit/core/engine/commands/workflow/context.ts` to select evidence across the complete revision range and persist a pending full review in existing artifacts before expansion.
- Tasks 2 and 3 extend `.bkit/core/engine/commands/workflow/steps.ts` to validate complete fresh and retained coverage at its actual revisions, isolate candidate reports and block continuation until required full review finishes.
- Task 2 updates `.bkit/core/engine/commands/workflow/tasks.ts` to reject candidate evidence when ticking production tasks.
- Task 3 updates `.bkit/core/engine/commands/workflow/status.ts` to resume pending full review first or restart full on uncertainty within the existing attempt budget.
- Task 4 updates `.bkit/core/prompts/bkit-build-plan-verify.md` to distinguish fresh checks from retained evidence, inspect affected contracts and docs, and require completed full review on uncertainty. Preserve headers, gaps, verdicts and `Loosened` handling.
- Task 4 updates `.bkit/core/workflows/bkit-build.md` to carry the disabled handoff and recovery through resume, no-plan conversion, group and holistic remediation and completion. Preserve production dispatch, gate order and decision pauses.
- Task 4 updates the verifier description in `.bkit/core/.bkit/prompts.md` and the Build Steps 8 and 10 entries in `.bkit/core/.bkit/workflows.md` to match those contracts.

**Protected test edits**

- Tasks 1–4 extend `.bkit/core/engine/commands/workflow/review.integration.test.ts` with 19 cases covering selection, coverage, completion isolation, recovery and compatibility.
- Task 4 extends `.bkit/core/engine/install/modules/index.integration.test.ts` with one installed lifecycle case across all five hosts.
- Task 4 extends `.bkit/core/engine/render/hosts.test.ts` with three cases covering production isolation, actual source revisions and mandatory recovery.
- Preserve existing production assertions. Limit adjustments in these three files to affected fixtures and assertions that mislabel retained evidence as fresh. Keep the planned-test lock and red proof requirements. Any additional protected edit needs separate approval.

**Generated copies only**

Build each changed engine source with `pnpm build` and include its output in the same commit. The only planned outputs are `dist/commands/workflow/context.js`, `dist/commands/workflow/steps.js`, `dist/commands/workflow/tasks.js` and `dist/commands/workflow/status.js`. In Task 5 run `pnpm tsx .bkit/core/engine/cli.ts upgrade` once to regenerate `.bkit/prompts.md`, `.bkit/workflows.md` and these installed copies from the approved sources.

<!-- prettier-ignore -->
| Host | Verifier prompt | Build workflow |
| --- | --- | --- |
| Claude | `.claude/agents/bkit-build-plan-verify.md` | `.claude/commands/bkit-build.md` |
| Codex | `.codex/agents/bkit-build-plan-verify.toml` | `.agents/skills/bkit-build/SKILL.md` |
| Cursor | `.cursor/agents/bkit-build-plan-verify.md` | `.cursor/commands/bkit-build.md` |
| OpenCode | `.opencode/agents/bkit-build-plan-verify.md` | `.opencode/commands/bkit-build.md` |
| Antigravity | `.agents/plugins/bkit/agents/bkit-build-plan-verify.md` | `.agents/plugins/bkit/skills/bkit-build/SKILL.md` |

Task 4 checks both source basenames with `pnpm instructions:show --file` before editing. Limit `.bkit/instructions.md` to the matching `bkit-build` and `bkit-build-plan-verify` Local Instructions and their generated coverage references. Keep the wording local to each source. Preview with `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, run `pnpm instructions:sync` only for expected drift and verify a clean recheck. Preserve shared clauses, other carriers and `.bkit/core/engine/tools/instructions.test.ts`.

Task 4 reviews the tracker-independent Build render diff in `.bkit/core/engine/render/trackers.test.ts`. Refresh only `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` for that suite's Build baseline case with Vitest's scoped snapshot update. Rerun the unchanged suite without updating. Reject unrelated snapshot changes. This refresh adds no matrix test.

Task 5 includes the regenerated `.bkit/version` manifest. Allow only changed `canonicalHashes` values for the two installed registries and the seven tracked mirrors above (both Claude, Cursor and OpenCode copies and the Codex verifier). Verify each against the regenerated file. Keep the key set, `pinnedVersion`, `claudeAllowDerived` and unrelated hashes unchanged. Exclude unrelated generator output.

Task 5 documents the existing record fields in `docs/data-schema.md`, diagnostic reasons in `docs/observability.md` and coverage in `docs/testing.md`. Verify all generated copies against their sources. Keep host model pins, high effort, 100 turns, tools, permissions, hooks, environment, CI and `package.json` unchanged. The existing caps remain five tasks and 25 tests per group, ten tests and three test files per task.

Keep the existing workflow audits in `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` and `.bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts` unchanged. Check the prompt and workflow against them through the existing suite. Task 5 still requires `pnpm bkit:gate:static-unit-integration`, `bkit check` and the scratch-consumer checks.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** The owner has reviewed naming, coverage semantics and every exact sensitive-file change above.

## 👤 ⚠️ Open Questions & Assumptions

- **Q1 — Which candidate should the separately coordinated comparison evaluate first?** This asks how much earlier work the candidate initially reads, not whether it can pass with incomplete coverage.
  - A) Follow prior gaps and fix effects, expanding on uncertainty — fewer initial reads, with dependency discovery to validate.
  - B) Screen every criterion and documentation obligation first — broader orientation, with higher recurring read cost.
  - Recommended: A — Decision order step 7, carried from the design; neither candidate has measured dominance. Quality code out constrains any later adoption.
  - Default if unanswered: the plan assumes A as the disabled candidate and keeps production full. No comparison is scheduled.
- **Q2 resolved by [Q54](https://github.com/cbartens/bkit/issues/1236#issuecomment-7935757370) A.** The approval recorded under Sensitive-file changes leaves all other Gate 1 confirmations pending. It does not start implementation or authorize a trial, rollout or production narrowing.
- **Assumption [check this first]:** Q34 A settles the planning target for fresh and retained evidence, not runtime adoption → treating it as runtime approval would weaken current PASS and task-ticking contracts. Source: input's 22 December owner answer and https://github.com/cbartens/bkit/issues/1236#issuecomment-7934563712, Decision order step 2.
- **Assumption [check this first]:** The existing context/report artifacts can persist a pending expansion before invocation and resume it without a new status event → if wrong, WS-2 cannot complete under the design's no-new-tracking constraint and the plan returns to the owner instead of inventing storage.
- **Assumption:** The design's recovery default stands: persist full-review obligation and resume full within existing limits; uncertain handover restarts full → an unsupported resume could silently omit required review. Decision order step 6, Runs finish unattended, from the design's settled recovery assumption.
- **Fact:** Current holistic verification precedes its mechanical gate, and `Tasks` feeds task ticking through `steps.ts` → #1271 is an external later qualification prerequisite, not P-1 backlog. Decision order step 3: `.bkit/core/workflows/bkit-build.md` Step 10; `.bkit/core/engine/commands/workflow/steps.ts` task-tick preparation.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** The owner has resolved or accepted the listed questions and assumptions.

## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Approach | Recommendation and deciding step |
| --- | --- |
| Smallest coherent disabled candidate in existing engine, reports and verifier | Take parent design P-1 WS-1–3 and Q34 A. Extend these surfaces together; leave readiness, comparison and rollout in their existing separate workstreams. It gives up immediate savings because production stays full. Steps 1–2 preserve owner scope; step 6, Engine over agents, selects deterministic coordination ownership. |
| Full production review without candidate support | Keep as the production control and mandatory fallback. Step 3: current workflow/report contracts require it. It supplies no candidate for later comparison. |
| Complete criterion and documentation screening | Carry as Q1 option B. Step 7: neither candidate has demonstrated coverage/cost dominance. |
| New helper, permanent shadow review or dependency catalog | Reject at step 1: scope excludes new tooling; step 3 finds existing owners. Extending them preserves every safeguard, test and diagnostic. |

## Out of Scope

The issue has no `Out of Scope` heading. Its constraints below remain boundaries; no downstream workstream is newly deferred, filed or approved.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Any change to verify's model or effort (including for re-checks only) belongs to #1202 — Investigate lower effort and cheaper models in workflow loops, undecided. Every re-check keeps Opus 5.5 at high here. | Exempt — separate undecided owner scope. | Existing #1202. |
| Direct tool, brief, fixture, and `bkit:gate:changed` fixes for mechanical verify gaps (`bkit:generate`, `bkit:text:ceiling`, `.bkit/instructions.md`, mirrors, `bkit:graph:check`, `bkit:slop:delta`, `Documentation Updates` in briefs, `tests/fixtures/`, Threat-model note rule) are owned by #1197 — Most task groups fail first verify; half only on docs or missed checks (`v6.4`). | Exempt — existing mechanical-fix scope. | Existing #1197. |
| Routing known mechanical failures past Opus verify in Steps 7–8 and running `build-holistic-gate` before Opus holistic verify in Step 10 are owned by #1271 — Route mechanical build failures to fix before Opus verify (`v6.5`). | Exempt — external prerequisite only. | Existing #1271; future post-challenge qualification. |
| Skipping holistic review between challenge rounds | Exempt — the design excludes skipping; known regressions require the check. | Existing `951-skip-holistic-between-challenge-rounds-option-d` deferral remains unresolved. |

Phase boundaries: P-2 (WS-4) prepares exact usage/replay readiness in existing artifacts; P-3 (WS-5) is a separately authorized comparison; P-4/5 (WS-6/7) require separate adoption approval. These already scoped deliverables are not P-1 tasks or new deferrals. No trials, scheduling, tracker creation, runtime edits during planning, new dependencies or new evidence store are authorized.

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Mechanical routing and holistic-gate-first ordering | #1271 | Build Steps 7–10 | Keep separate; record future qualification dependency, make no issue or routing changes. |
| Mechanical generation, brief and fixture gaps | #1197 | Build loop and fixtures | Keep separate. |
| Test weakening and red-proof enforcement | #1025, #927 | Verify and completion boundaries | Preserve existing safeguards; propose separate work only if a concrete new gap emerges. |
| Lower model/effort | #1202 | Existing verifier role | Keep separate and undecided. |
| Correct a recorded test baseline | #1296; `plan-related-issues.md:516` | Validity of earlier test evidence after correction | Keep baseline-correction work separate; reassess inputs if it lands first. |
| Completion exception authority | #1333; `plan-related-issues.md:128` | Completion evidence and Decision Pause | Keep authority changes separate; preserve current owner requirements. |
| Five-host release audit | #1338; `plan-related-issues.md:320` | Host evidence | Keep release-audit work separate; P-1 retains its own lifecycle/render checks. |
| Review-pattern research | #1244; `plan-related-issues.md:1027` | Review scope and independent quality measurement | Keep reviewer-selection research outside P-1. |
| Independent review and stale findings | #1249; `plan-related-issues.md:1058` | Earlier findings and independent evidence | Keep research separate; add no voting or review mechanism. |
| Tracker-routing workflow catalog | #1264; `plan-related-issues.md:882` | Shared workflow catalog | Preserve concurrent catalog changes without adding tracker-routing work. |
| Skip holistic check between challenge rounds | `951-skip-holistic-between-challenge-rounds-option-d` | Step 10 | Keep deferred; no skipped review. |

No audit findings were supplied. Parent design and related issues are context only outside WS-1–3.

## Security & Privacy

- [x] **User Input:** Validate selected paths, Git revisions/ancestry, active-run identity and plan/test ownership. External logs, reports and diffs remain untrusted data.
- [x] **PII:** Use safe relative paths and bounded identities/reasons in diagnostics; exclude secrets and consumer identifiers.
- [x] **Role-Gated Mutation:** Candidate output cannot authorize production completion or task ticks, and owner-only choices remain owner-only.

No new API route, database mutation, redirect, webhook, secret or env variable applies.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** Existing manifest and lockfile are accessible; no dependency changes are planned.
- [x] **Dependency Versions:** `direnv exec . pnpm bkit:deps:outdated` ran and exited 1 after listing outdated packages: coverage-v8 and Vitest 5.1.0→5.1.2, oxlint-tsgolint 7.0.2006→7.0.2009, tsx 4.23.15→4.23.16, lint-staged 17.6.0→17.7.0, oxlint 1.92.0→1.98.0, Prettier 3.9.10→3.10.3, Node types 24.19.2→26.6.12, cross-spawn 7.1.2→8.0.0 and Vite 6.4.6→8.4.3. No listed update establishes a P-1 blocker; keep the locked versions. Node v24.22.0 matches `.nvmrc` 24; pnpm is 10.34.9; Git is 2.56.0. The package and installed managed payload identify bkit 6.3.0; `bkit --version` is unsupported and returned `[bkit] Unknown flag: --version. Run `bkit help` for usage.` No backend or service CLI is required.
- [x] **Existing-Solution Search:** Existing coordination, reports, CLI integration fixtures and host render tests are recorded in Reuse Inventory.
- [x] **User Context:** All named local inputs are readable in the feature worktree. No account, credentials or service details are needed.
- [x] **Project Context:** Relevant baseline/report-naming decisions and the two 951 deferrals were read. Their older assertions do not override current source or Q34 A.
- [x] **Project Documents:** Architecture, technology, security and testing were assessed through `.agents/docs.md`; checkout records and diagnostic conventions also apply.
- [x] **Prerequisite Plans:** None for P-1. P-2 readiness is separate and does not block disabled implementation. #1271 proof blocks future holistic qualification only.

### Conditional

- [x] **Secrets & Env Vars:** Not applicable; no new credentials or env settings.
- [x] **Schema State:** Versioned checkout records, not a database; the proposed body fields fit `docs/data-schema.md` § Checkout records.
- [x] **Architecture & UI:** Existing CLI, Markdown and host rendering boundaries apply; no UI.
- [x] **Observability:** Existing command diagnostics and report/context bodies carry identity, rejection and expansion reasons; no log service or status event.
- [x] **Deployments & Setup:** Source ownership, committed dist and generated renders follow current deployment conventions; no CI lane, hook, release or installation-policy change.
- [x] **Notifications:** Not applicable; no alert or toast.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed. Planning Q34 A alone leaves these boxes unchecked.

- [ ] **Acceptance Scenario confirmed:** The owner review is recorded.
- [ ] **Breaking Changes confirmed:** The owner review and exact sensitive-file authorization are recorded.
- [ ] **Open Questions confirmed:** The owner review resolves implementation-blocking questions.
- [x] **Security & Privacy checked:** Applicable evidence-validation and privacy requirements are specified below.
- [x] **Reuse Inventory complete:** Every introduced capability extends a named existing artifact.
- [x] **Reuse reasons:** No NEW files are proposed.
- [ ] **Gate 1 — Verified:** All Core and applicable Conditional items and the owner requirements above are satisfied.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | `docs/architecture.md` §§ Containers, Package boundaries, File placement | Covered | Existing engine and payload placement suffice; no new component. |
| Technology | `docs/technology.md` | Yes | `docs/technology.md` §§ Stack, Build & Output, Execution Hosts, Conventions | Covered | Existing TypeScript, Vitest and five renderers; no dependency. |
| Security | `docs/security.md` | Yes | `docs/security.md` §§ Public repo content, Shell Injection, PII | Covered | Retain untrusted-data fences; revision and path validation use argument arrays. |
| Testing | `docs/testing.md` | Yes | `docs/testing.md` §§ Which tier does a behaviour need?, Integration, Running locally, Test first; `docs/templates/bkit-plan.md` § Verification Plan (re-consulted for P1-3/P1-5) | Covered | Local Git/filesystem CLI boundaries use Integration; pure render assertions use Unit. TEST FIRST cases exercise new candidate contracts absent today and preserve production assertions alongside them. The complete local gate, `bkit check` and Gate 4 proof are required. No model boundary is crossed or claimed validated. |
| Schema | `docs/data-schema.md` | Yes | `docs/data-schema.md` § Checkout records | Covered | Extend context/report body documentation; no status event, machine header or database schema. |
| Observability | `docs/observability.md` | Yes | `docs/observability.md` §§ Signals, Correlation, Error tracking | Covered | Extend existing diagnostics and body provenance; no new store. |
| Deployments | `docs/deployments.md` | Yes | `docs/deployments.md` §§ Run-level decision matrix, Pre-push checklist, dist commit policy; Pre-push checklist re-consulted for P1-5 | Covered | Task 5 requires the complete static/unit/integration gate and `bkit check`, plus existing build, drift and scratch-install checks. No release/CI change. |
| Design | `docs/design.md` | No — no UI | None | Not applicable | None. |
| Setup | `docs/setup.md` | No — no setup change | None | Not applicable | Existing direnv and dependencies suffice. |
| Noise | `docs/noise.md` | No — no signal downgrade | None | Not applicable | None. |
| Notifications | Index has no applicable notification document | No — no alerts or toasts | None | Not applicable | None. |

## Data Schema Integration

### Data Schema Usage

**Input:** Existing active-run status/invocation identity; reports and decisions; plan/task/test inventory at every revision; complete Git history/diffs; briefs, test-first evidence and challenge findings.

**Output:** Existing selected-context and report bodies. No database, status event, machine header, ledger type or second evidence store is introduced. Candidate reports cannot satisfy production status or task boxes.

### Data Schema Changes

None to database or status schema. Document existing body fields in `docs/data-schema.md` § Checkout records: run/attempt/invocation; plan, reviewed and current revisions; complete range and source paths; fresh/retained/unresolved obligations; requested/final scope; pending expansion reason, required full scope and destination report.

## Reuse Inventory

Searches used `rg -l 'Groups Verified|build-plan-verify|cleanBase'` in workflow commands, ledgers, prompts and workflows, then capped matches/opened source ranges. `rg --files` located existing integration and renderer suites. The initial engine/tests path was absent; the corrected engine/audits and command searches found known hits. `docs/capabilities.md` maps existing context, steps, status and status-ledger owners. Current Node/Git, TypeScript and Vitest facilities suffice; no dependency is introduced.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Applicable evidence and comparison range | `.bkit/core/engine/commands/workflow/context.ts` | Searched `writeDiffArtifact`, `brief`, `readRuns`, `defaultRange`; opened context and diff interfaces; capability owner map | Existing context command, diffs and briefs | EXTEND | Call internal selection from the integration fixture only. Production callers stay full. |
| Truthful coverage and completion isolation | `.bkit/core/engine/commands/workflow/steps.ts` | Searched `preparePlanTick`, `Tasks`, `bodyProblem`, `finish`; opened tick preparation | Existing header/body validation and completion | EXTEND | Validate revision-bound union and reject it as production completion evidence. |
| Task ticking protection | `.bkit/core/engine/commands/workflow/tasks.ts` | Traced actual import from steps.ts and opened tasks.ts contract | Existing task-box writer | EXTEND | Candidate observations cannot tick production tasks. |
| Mandatory expansion recovery | `.bkit/core/engine/commands/workflow/status.ts` | Searched/opened `resume`, `route`, `sourceChangedSinceVerify` and resume inputs | Existing resume/router | EXTEND | Consult existing context/report pending full obligation first. |
| Candidate semantic review | `.bkit/core/prompts/bkit-build-plan-verify.md` | Read complete prompt; searched `Groups Verified`, `Tasks`, `Mode` | Existing Group/Holistic verifier and body sections | EXTEND | Keep the same helper and pins; add truthful observational coverage and mandatory expansion. |
| Workflow handoff and log inputs | `.bkit/core/workflows/bkit-build.md` | Searched `build-plan-verify`, `Read:`, `Groups Verified`; traced resume, no-plan and Steps 7–10 | Existing group/holistic loops | EXTEND | Production remains full; disabled candidate instructions retain all routes and original evidence. |
| Local lifecycle integration coverage | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | Located via `rg --files`; opened real Git and tsx CLI fixture | Existing isolated checkout/report/status fixture | EXTEND | Add selection, coverage and recovery scenarios without another test harness. |
| Installed five-host lifecycle | `.bkit/core/engine/install/modules/index.integration.test.ts` | Opened existing dispatch fixture and host imports | Existing dispatcher and installed-output checks | EXTEND | Exercise candidate fixtures on installed renders without model calls. |
| Pure renderer contract | `.bkit/core/engine/render/hosts.test.ts` | Opened host-transform imports and representative tests | Existing renderer assertions | EXTEND | Check full defaults, source revisions and recovery wording in process. |
| Workflow catalog | `.bkit/core/.bkit/workflows.md` | Opened catalog rules and conventions | Existing behavior reference | EXTEND | Keep matching workflow contract in its canonical home. |
| Prompt catalog | `.bkit/core/.bkit/prompts.md` | Opened catalog rules and pin registry | Existing verifier entry | EXTEND | Describe disabled support without changing role/settings. |
| Record body documentation | `docs/data-schema.md` | Read Checkout records | Existing record table | EXTEND | Record body additions; no new schema family. |
| Diagnostics | `docs/observability.md` | Read Signals, Correlation, Error tracking | Existing command stderr and run artifacts | EXTEND | Add explicit fallback/recovery reasons to the current signal path. |
| Test documentation | `docs/testing.md` | Read tier rubric, Integration and local commands | Existing tier and coverage homes | EXTEND | Add integration/render coverage using current conventions. |

## Architecture & Component Changes

**Ledger rows:** `1236-p1-production-full`, `1236-p1-truthful-retained-coverage`, `951-holistic-base-last-clean-check`, `1236-p1-existing-engine-and-verifier`, `1236-p1-full-expansion-recovery`, `1236-model-effort-separate`, `1236-mechanical-fixes-separate`, `1236-mechanical-routing-separate`.

### Database Migrations

None.

### Build verification

All named files exist; each change is an EXTEND from Reuse Inventory. No new file, helper role or tracking system is proposed. Runtime implementation is future work subject to Gate 1.

#### [MODIFY] `.bkit/core/engine/commands/workflow/context.ts`

**Disabled execution path for Tasks 1–4**

1. In `review.integration.test.ts`, use the existing temporary Git checkout and its `bkit` subprocess helper to run `context diff` against the reviewed base. Inspect the diff artifact and compare it with the committed range. Pass that checkout, its plan, reports, status and revisions to internal functions in the existing command modules. Only the fixture calls candidate selection in `context.ts` and candidate coverage validation in `steps.ts`. Assert their returned obligations, source revisions, full-review reasons and on-disk evidence directly.
2. In an isolated copy of the same case, submit the candidate body to the existing group and holistic `steps finish` paths with otherwise valid inputs. Check refusal for the candidate reason, unchanged task boxes and no completion row. Run a matching ordinary full report as the positive control. Keep production task input and tick semantics intact.
3. Interrupt after writing the pending full obligation to the existing fixture artifact. Start a fresh `status resume` subprocess and inspect its route, the persisted obligation and attempt counts. Exercise mismatched and completed full reports through `steps finish`. Only the matching full result may unblock continuation. These production safeguards can require full review but can never select a narrower review.
4. Use local fixture inputs without posting or dispatching an agent. No flag, setting, environment switch, new CLI output field or production candidate dispatch is added. Keep command specifications and both CLI catalogs unchanged. No `cli:sync` update is needed.

Implement selection inside the existing context module for the fixture only. Bind active run, attempt, invocation, plan/reviewed/current revisions, complete comparison range, unresolved gaps, planned checks and decisions. Check every intermediate plan revision. Allow only matching active-run evidence for ticks, and matching challenge findings/decisions for appended groups, unique task IDs and corresponding matrix rows. All earlier obligations must otherwise match exactly. Every new group gets full first review. Missing, contradictory, stale, non-ancestor, merged, partial or unexplained evidence selects full; no current `cleanBase` field is assumed.

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

In existing report body sections, validate freshly checked, retained and unresolved/invalidated obligations. Each retained item records the actual source report and revision, plan identity and applicability reason. Reject incomplete, duplicate, contradictory or wrong-revision unions. A clean verdict alone is insufficient baseline proof. Candidate validation stays observational; it cannot create production completion. Preserve machine headers, gaps and `Loosened` handling.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tasks.ts`

Reject observational candidate coverage at the existing production task-tick boundary. Existing production `Tasks` retains its fresh-review semantics; earlier IDs cannot be copied to imply new checks.

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`

Persist the pending full obligation in existing context/report artifacts before expansion: run/attempt/invocation; plan, reviewed and current revisions; complete range, selected sources, requested scope, required full scope, reason and destination. Resume consults it before selection/continuation. Only a matching completed applicable full report clears it. Uncertain or missing handover restarts full under the same allowances, attempts and Decision Pause.

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-verify.md`

Production and first reviews remain full. Disabled candidate review follows every unresolved gap, the complete fix history, planned checks and wider contracts/docs, including unchanged affected files. Report actual fresh/retained revisions truthfully. Uncertain evidence or wider impact requires immediate full expansion and a completed full result. Keep the same helper, model/effort, gap format, verdicts and headers.

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

Trace resume, no-plan conversion, Steps 7–10, remediation, task ticks and Decision Pause together. Describe disabled candidate handoff without activating it. Production dispatch keeps full inputs and reviews between challenge rounds. #1271 gate ordering remains unchanged. The workflow describes the fixture contract without invoking candidate selection.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`

#### [MODIFY] `.bkit/core/.bkit/prompts.md`

Keep matching catalogs, pin declarations and all five host renders aligned. Regenerate installed payloads from canonical sources.

#### [MODIFY] `.bkit/core/engine/commands/workflow/review.integration.test.ts`

#### [MODIFY] `.bkit/core/engine/install/modules/index.integration.test.ts`

#### [MODIFY] `.bkit/core/engine/render/hosts.test.ts`

Land matrix tests with the corresponding task. Integration tests cross real temporary Git/filesystem and source CLI boundaries; render tests assert pure transformations. No model call or equivalent-coverage claim is made. Preserve production full-review cases and update only obsolete candidate assertions that mislabel retained evidence as fresh.

#### [MODIFY] `docs/data-schema.md`

#### [MODIFY] `docs/observability.md`

#### [MODIFY] `docs/testing.md`

Document existing-artifact bodies, explicit bounded diagnostics and lifecycle verification. Commit each engine output with its source. Verify the build and regenerate the installed copies in Task 5 within the approved inventory.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None — no existing artifact is replaced. Existing production full-review tests remain applicable. Tasks sweep the named test files and update obsolete in-file assertions only if they mislabel candidate retained evidence as freshly checked; no whole-file deletion is planned.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` | Disabled candidate selection/recovery and unchanged full production contract. |
| `.bkit/core/.bkit/prompts.md` | Candidate bodies in the same verifier role, preserving pins. |
| `docs/data-schema.md` | Existing context/report body identities, coverage and pending expansion. |
| `docs/observability.md` | Selection rejection, pending expansion and recovery reasons with owning command diagnostic prefixes. |
| `docs/testing.md` | Local lifecycle and host-render coverage; no model-boundary equivalence claim. |

No architecture, technology, cron, CI, notifications or setup update is required.

## Rollback Strategy

Code-only — `git revert` of implementation is sufficient. Production dispatch is already full throughout P-1. An interrupted candidate retains a mandatory full obligation; rollback cannot promote its partial evidence to production completion. No database, external resource or credentials require rollback.

## Agent Execution Runbook

**Integration shape:** One PR containing the coherent disabled contract is suitable. Task order is implementation advice; it introduces no merge method or extra integration gate. No task authorizes runtime changes during this planning phase.

**Shared-surface risk:** Tasks 1–3 touch high-risk shared context, completion, task-tick and resume owners. Scope new behavior to the explicit disabled Build candidate; preserve legacy production artifacts, non-Build routing, the shared diff writer's review-command caller and ordinary production `tasks tick` inputs. Tasks 1–4 retain their real-CLI and rendered-host checks; Task 5 retains built-consumer inspection. Decision order step 3: the shared callers traced in `plan-review-2.md` establish these compatibility obligations.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Disabled candidate with complete coverage and recovery

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Bind applicable evidence and complete comparison without changing production scope
  - **READ:** `docs/architecture.md`: Existing command ownership and file placement.
  - **READ:** `docs/technology.md`: Existing TypeScript, CLI and Git conventions.
  - **READ:** `docs/security.md`: Untrusted artifacts and safe subprocess arguments.
  - **READ:** `docs/testing.md`: Local boundary integration tests.
  - **READ:** `docs/data-schema.md`: Existing checkout-record identity.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context.ts`: Select revision-bound evidence only through the internal fixture path; validate every intermediate plan revision and complete diff, including backed ticks/challenge additions, with full fallback and production-full default.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.integration.test.ts`: Add real-Git/source-CLI selector cases from the matrix and fix affected existing cases.
  - **DONE WHEN:** All six Task 1 matrix tests pass against real Git/source CLI; first and ordinary production repeat reviews select full, and candidate evidence records exact source/current revisions and all invalidating reasons.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `first reviews and ordinary production repeats stay full` fails on the new disabled candidate selection omitting explicit full-scope results with run/revision identity and reasons for first reviews or production repeats; the same test asserts unchanged production scope.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `local fix retains unchanged evidence at its original revision` fails on retained evidence being relabeled with the fix revision or losing its applicability reason.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `changed earlier obligation forces full even when later reverted` fails on intermediate invalidating edits remaining eligible.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `validated challenge additions receive fresh coverage` fails on matching appended tasks/tests being omitted or treated as retained.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `tick without matching active-run evidence cannot preserve eligibility` fails on a bare checkbox being accepted as review evidence.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `missing stale nonancestor merged or partial evidence selects full` fails on incomplete or wrong-history evidence producing a narrowed selection.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Validate truthful coverage and prevent observational evidence from production completion
  - **READ:** `docs/architecture.md`: Completion and record owners.
  - **READ:** `docs/technology.md`: CLI conventions.
  - **READ:** `docs/security.md`: Trusted completion boundaries.
  - **READ:** `docs/testing.md`: Real CLI integration requirements.
  - **READ:** `docs/data-schema.md`: Existing report/status shapes.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: Validate fresh/retained/unresolved body coverage with source revisions, reject incomplete unions and keep candidate results observational.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tasks.ts`: Refuse candidate evidence at production task ticking while preserving normal full-report behavior.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.integration.test.ts`: Add coverage/consumer cases and fix affected existing cases.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** All five Task 2 matrix tests pass; an unsupported union, incomplete baseline or candidate artifact cannot tick a production task or complete holistic verification.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `complete revision-bound coverage union is observational only` fails on a valid retained union being described as freshly checked or promoted to production evidence.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `missing duplicate conflicting or wrong-revision coverage is refused` fails on unsupported coverage being accepted.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `incomplete CONCERNS baseline is not reusable` fails on zero failures masking missing group coverage.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `unresolved gaps survive multiple fix rounds` fails on a later small diff dropping an earlier unresolved gap.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `candidate report cannot tick tasks or complete production holistic verify` fails on an observational report mutating task boxes or recording production completion.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Make mandatory full expansion survive interruption and resume
  - **READ:** `docs/architecture.md`: Existing status/context coordination.
  - **READ:** `docs/technology.md`: Existing CLI/runtime conventions.
  - **READ:** `docs/security.md`: Artifact identity and trust boundaries.
  - **READ:** `docs/testing.md`: Real subprocess and checkout fixtures.
  - **READ:** `docs/observability.md`: Explicit bounded diagnostics and correlation.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context.ts`: Persist pending full obligation in existing context/report artifacts before expansion and emit identity/reason diagnostics.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.ts`: Resume pending full obligations first; clear only on matching completed full report, restart full on uncertainty and preserve accounting/Decision Pause.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: Prevent continuation while mandatory full review lacks its completed applicable result.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.integration.test.ts`: Add interruption/recovery cases and fix affected existing cases.
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** All four Task 3 matrix tests pass; on-disk pending identity survives process interruption and only the matching full result permits continuation without extra allowance.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `full obligation is durable before expansion begins` fails on expansion starting before its required full scope is persisted.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `interrupted expansion resumes full within existing allowance` fails on resume selecting narrow scope or resetting the attempt budget.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `only applicable completed full report clears pending expansion` fails on a partial or mismatched report clearing the obligation.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `uncertain handover restarts full without extra allowance` fails on missing provenance allowing narrow continuation or another allowance.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Align the verifier, every consumer path and five host renders under disabled support
  - **READ:** `docs/architecture.md`: Canonical payload and generated-host boundaries.
  - **READ:** `docs/technology.md`: Renderer and pin conventions.
  - **READ:** `docs/security.md`: Untrusted log/diff handling.
  - **READ:** `docs/testing.md`: Renderer Unit and installed-boundary Integration coverage.
  - **READ:** `docs/observability.md`: Required expansion/rejection diagnostic reasons.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-verify.md`: Full production default, disabled candidate fresh/retained evidence, wider contract/doc inspection and mandatory completed full expansion.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Align disabled support across resume, no-plan conversion, group/holistic remediation, task ticking and Decision Pause; retain full production dispatch and existing #1271 ordering.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: Matching disabled-support contract.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: Matching verifier contract with unchanged pins.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.integration.test.ts`: Log/impact, prerequisite and compatibility cases.
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: Exercise the disabled lifecycle through installed Claude, OpenCode, Codex, Cursor and Antigravity output and real CLI fixtures.
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: Pure production-default, source-revision and recovery contract assertions.
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** All eight Task 4 matrix tests pass; every host retains full production/first review, original evidence access, mandatory full recovery, headers/gaps/Loosened and owner pauses, with no routing or model/effort change. Verify the scoped instruction entries and Build snapshot under Sensitive-file changes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `selected logs preserve decisions and original evidence access` fails on active decisions or original source references disappearing from selected evidence.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `unchanged callers and documentation remain reachable for expansion` fails on the selected path set excluding an affected unchanged contract or document.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `missing routing proof cannot enable holistic narrowing` fails on the new candidate selection omitting the missing-routing-prerequisite reason and explicit full-scope result; the same test asserts that production holistic review remains full.
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `disabled candidate lifecycle survives all five host renders` fails on a rendered host losing coverage or interruption/recovery constraints.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `headers gaps loosened handling and decision pauses remain compatible` fails on the new candidate coverage body or pending-full state not being handled with the existing header, gap, loosened and owner-pause contract; the same test checks ordinary production compatibility.
    - `.bkit/core/engine/render/hosts.test.ts` `production full contract remains in every rendered verifier` fails on rendered instructions omitting the new explicit disabled-candidate isolation from production completion; the same test retains full group/holistic scope and unchanged model/effort pins. Full defaults alone are regression assertions, not the planned red trigger.
    - `.bkit/core/engine/render/hosts.test.ts` `candidate instructions retain exact source-revision evidence` fails on transformed instructions implying retained evidence was checked at the current revision.
    - `.bkit/core/engine/render/hosts.test.ts` `generated candidate instructions retain mandatory full recovery` fails on transformed instructions allowing an interrupted fallback to pass without completion.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Document and regenerate the completed disabled contract
  - **READ:** `docs/architecture.md`: Source and generated-artifact ownership.
  - **READ:** `docs/technology.md`: Build/output and current dependencies.
  - **READ:** `docs/security.md`: Public tracked-content boundaries.
  - **READ:** `docs/deployments.md`: Existing local gates and dist policy.
  - **READ:** `docs/testing.md`: Required complete local gate and failing-first versus preservation assertions.
  - **UPDATE:** `docs/data-schema.md`: Existing context/report body fields and pending full obligation.
  - **UPDATE:** `docs/observability.md`: Existing command diagnostics, reason and identity fields.
  - **UPDATE:** `docs/testing.md`: Integration lifecycle and five-host fixture coverage.
  - **DEPENDS ON:** 1, 2, 3, 4
  - **DONE WHEN:** All Documentation Updates rows match the implemented contract; `pnpm bkit:gate:static-unit-integration` and `bkit check` pass with recorded output; `pnpm build`, scratch-consumer install/upgrade using the built CLI, and inspection of every host's generated verification artifacts show full production defaults; existing dist/drift checks pass without unrelated permission or hook edits. Every Automated Tests box has proof for Gate 4. Check the generated manifest against the exact hash scope under Sensitive-file changes.
  - **TEST FIRST:** n/a — documentation and generated artifacts only; behavioral tests land in Tasks 1–4, and regenerated output is not a failing-first test.

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** No NEW files or parallel record store were introduced.
- [ ] **Extensions landed:** Every EXTEND capability landed in its named existing owner.
- [ ] **No gate weakened:** Production verification, attempts, pauses and test protections retain their current force.
- [ ] **Red before code:** Every listed behavioral test has recorded red or updated-test evidence before its implementation.
- [ ] **Tests unchanged:** Planned tests match their recorded baseline or an authorized takeover.
- [ ] **Unproven tests:** Only an owner-written exception can clear missing red proof.
- [ ] **Gate 2 — Verified:** Every item above is checked.

**Mandatory Tasks (Testing & Documentation):** Matrix-to-task correspondence, existing-test repair, new-test existence, explicit diagnostics and all Documentation Updates are included in the tasks' DONE WHEN fields. No later task carries another task's missing behavior tests.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** Every Documentation Updates row is complete.
- [ ] **Docs index accurate:** Existing indexed homes remain accurate; no new doc kind is introduced.
- [ ] **Gate 3 — Verified:** Every item above is checked.

## Verification Plan

### Automated Tests

Required build-phase checks; the runbook's DONE WHEN fields also carry these completion requirements.

- [ ] **Full Local Gate Suite:** Run the existing deepest `pnpm bkit:gate:static-unit-integration` and `bkit check` through the normal build workflow.
- [ ] **Matrix Coverage:** Run the 23 planned tests in the three exact target files and inspect report, task-box and resume outcomes rather than exit codes alone.
- [ ] **Test Synchronization:** Fix affected existing review, status, steps, task and renderer assertions in their behavior task; retain full production-review tests.
- [ ] **Build Configuration:** Existing Vitest tier selection and test-exclusion rules remain unchanged.
- [ ] **All-host footprint:** The fresh scratch consumer receives built CLI output, preserving full defaults and current pins on all five hosts.
- [ ] **Boundary limits:** No database, external service or model boundary is crossed. Synthetic fixtures prove deterministic lifecycle behavior, not semantic quality, trial readiness, cost savings or adoption safety.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** Every Automated Tests box is checked, with proof from actual test output or CLI results.

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unchecked box blocks neither merge nor plan approval.

- [ ] Inspect the ordinary local-fix fixture and the #1237 example: fresh gap/binding checks name the fix revision; retained parsing/merge evidence names its actual earlier revision, source report and applicability reason.
- [ ] Change an earlier obligation, including a later reversal: observe full selection and no production task tick from candidate evidence.
- [ ] Interrupt candidate full expansion: observe a persisted obligation, full resume and clearing only after the matching completed full report.
- [ ] Inspect generated host outputs: production and first reviews remain full; no trial or adoption is scheduled.
