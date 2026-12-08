Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/plan-blocks.ts:138
- build-challenge round 1: LOW .bkit/core/workflows/bkit-plan.md:409
- build-challenge round 2: LOW docs/deferrals.jsonl:622
- build-challenge round 2: MEDIUM .bkit/core/prompts/bkit-plan-generate.md:50, accepted limitation
- build-plan-gaps-remediate (group 3) CONCERNS
- 1 item(s) accepted at the Decision Pause
- 2 item(s) accepted without the owner (assumed; ship asks to confirm)
- 5 deferral(s) from this run remain open

Plan tasks: 6 of 6 ticked in `docs/plans/202612/1178-plans-carry-issue-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Decisions Taken Without You

- build.verify Q1 — Task 4: taken as A) Fix now — the gap is fixable and inside the goal: without it the plan review removes the rows Task 4 tells the writer to keep (ask:false, LOCAL). (`docs/plans/202612/logs/1178-plans-carry-issue/build-decision-1-2.md`)
- build.verify Q1 — Task 5 `plan-out-of-scope keeps an issue item that waives a docs/security.md control out of the Exempt rows`: taken as A) Accept — Task 5 was accepted without a fix, so there is no code for this test to prove, and the security choice stays open in its deferral (ask:false, LOCAL). Needs your confirmation: ship asks. (`docs/plans/202612/logs/1178-plans-carry-issue/build-decision-1-3.md`)
- build.verify Q2 — Task 5 `bkit-plan-scope-check flags an Exempt row that waives a docs/security.md control as CRITICAL`: taken as A) Accept — Task 5 was accepted without a fix, so there is no code for this test to prove, and the security choice stays open in its deferral (ask:false, LOCAL). Needs your confirmation: ship asks. (`docs/plans/202612/logs/1178-plans-carry-issue/build-decision-1-3.md`)

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 1 | - |
| build-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-input-1.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | `docs/plans/202612/1178-plans-carry-issue-plan.md`, `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-check.md` |
| build-plan-current | - | - | 1 | - |
| build-install-skills | - | - | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-install-skills.md` |
| build-group-start (group 1) | - | - | 1 | - |
| build-plan-tests (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | - | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 0 | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-verify-1-1.md` |
| build-plan-verify-holistic | PASS | 0 | 3 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-verify-holistic-1-3.md` |
| build-holistic-gate | PASS | - | 3 | `docs/plans/202612/logs/1178-plans-carry-issue/build-holistic-gate-1-3.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-challenge-1.md`, `docs/plans/202612/logs/1178-plans-carry-issue/build-challenge-2.md` |
| build-group-start (group 2) | - | - | 1 | - |
| build-plan-tests (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | - | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 0 | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-verify-2-1.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-challenge-1.md`, `docs/plans/202612/logs/1178-plans-carry-issue/build-challenge-2.md` |
| build-decision | - | - | 3 | `docs/plans/202612/logs/1178-plans-carry-issue/build-decision-1-3.md` |
| build-group-start (group 3) | - | - | 1 | - |
| build-plan-tests (group 3) | PASS | - | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | - | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | - | 2 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 0 | 4 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-verify-3-4.md` |
| build-plan-gaps-remediate (group 3) | CONCERNS | - | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-gaps-remediate-3-1-log.md` |
| build-run-tests | PASS | 0 | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/run-tests-1.md` |

## Resolved Findings

- build-challenge round 1: MEDIUM .bkit/instructions.md:4140, resolved by build-plan-verify (group 2, task 3)
- build-challenge round 2: MEDIUM .bkit/instructions.md:4140, resolved by build-plan-verify (group 3, task 4)

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1178-plans-carry-issue/build-input-1.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | `docs/plans/202612/1178-plans-carry-issue-plan.md`, `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-check.md` |
| build-plan-current | - | 1 | - |
| build-install-skills | - | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-install-skills.md` |
| build-group-start (group 1) | - | - | - |
| build-plan-tests (group 1) | PASS | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-verify-1-1.md` |
| build-plan-verify-holistic | PASS | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-verify-holistic-1-1.md` |
| build-holistic-gate | PASS | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-holistic-gate-1-1.md` |
| build-challenge | CONCERNS | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-challenge-1.md`, `docs/plans/202612/logs/1178-plans-carry-issue/build-challenge-2.md` |
| build-group-start (group 2) | - | - | - |
| build-plan-tests (group 2) | PASS | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-verify-2-1.md` |
| build-plan-verify-holistic | PASS | 2 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-verify-holistic-1-2.md` |
| build-holistic-gate | PASS | 2 | `docs/plans/202612/logs/1178-plans-carry-issue/build-holistic-gate-1-2.md` |
| build-challenge | CONCERNS | 2 | `docs/plans/202612/logs/1178-plans-carry-issue/build-challenge-1.md`, `docs/plans/202612/logs/1178-plans-carry-issue/build-challenge-2.md` |
| build-decision | - | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-decision-1-1.md` |
| build-group-start (group 3) | - | - | - |
| build-plan-tests (group 3) | PASS | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | CONCERNS | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-verify-3-1.md` |
| build-plan-gaps-remediate (group 3) | CONCERNS | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-gaps-remediate-3-1-log.md` |
| build-plan-verify (group 3) | CONCERNS | 2 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-verify-3-2.md` |
| build-decision | - | 2 | `docs/plans/202612/logs/1178-plans-carry-issue/build-decision-1-2.md` |
| build-plan-tasks (group 3) | PASS | 2 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | CONCERNS | 3 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-verify-3-3.md` |
| build-plan-verify (group 3) | PASS | 4 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-verify-3-4.md` |
| build-plan-verify-holistic | PASS | 3 | `docs/plans/202612/logs/1178-plans-carry-issue/build-plan-verify-holistic-1-3.md` |
| build-holistic-gate | PASS | 3 | `docs/plans/202612/logs/1178-plans-carry-issue/build-holistic-gate-1-3.md` |
| build-run-tests | PASS | 1 | `docs/plans/202612/logs/1178-plans-carry-issue/run-tests-1.md` |
| build-decision | - | 3 | `docs/plans/202612/logs/1178-plans-carry-issue/build-decision-1-3.md` |

## Challenge

- Task 3 — MEDIUM — ticked (`docs/plans/202612/1178-plans-carry-issue-plan.md`)
- Task 4 — MEDIUM — ticked (`docs/plans/202612/1178-plans-carry-issue-plan.md`)
- Task 5 — MEDIUM — ticked (`docs/plans/202612/1178-plans-carry-issue-plan.md`)
- Task 6 — MEDIUM — ticked (`docs/plans/202612/1178-plans-carry-issue-plan.md`)
- LOW, deferred: 1178-plans-carry-issue-challenge-low-bkit-core-engine-commands-workflow-plan-blocks-ts-138 — LOW build challenge finding at .bkit/core/engine/commands/workflow/plan-blocks.ts:138: An issue `Out of Scope` item holding a `|`, even GFM-escaped as `\|`, copied word for word into the plan's pipe table is split across cells by `tableCells`, so `bkit ledgers triage` reads a cut-short `Excluded item` and shifted columns for the owner's own non-goal. Done when: `tableCells` keeps an escaped `\|` inside its cell, so `outOfScope` returns a row whose excluded item holds `PASS\|FAIL` as one 3-cell row with the item whole in `cells[0]`
- LOW, deferred: 1178-plans-carry-issue-challenge-low-bkit-core-workflows-bkit-plan-md-409 — LOW build challenge finding at .bkit/core/workflows/bkit-plan.md:409: When plan review flags a missing issue `Out of Scope` item, `@bkit-plan-update` is told to copy it word for word, but neither apply-review invocation lists `plan-input-{RUN}.md` in `Read`, so the updater can only paraphrase the item from the critique. Done when: both apply-review `@bkit-plan-update` invocations in `.bkit/core/workflows/bkit-plan.md` (`APPLY_ROUND` = 1 and later rounds) list `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md` in `Read`, and the installed workflow copies are refreshed
- LOW, deferred: 1178-plans-carry-issue-challenge-security-nongoal-exempt — MEDIUM build challenge finding, raised twice, out of #1178's goal: its fix carves exceptions into the word-for-word copy rule that #1178 Success Criterion 1 and Narrative set. Round 1: build-challenge-2.md TASK 1 at .bkit/instructions.md:4140, as of commit c37cf6128 (the file was overwritten in round 2). Round 2: build-challenge-2.md TASK 1 at .bkit/core/prompts/bkit-plan-generate.md:50, plan TASK 5; it adds that any issue commenter can supply the item (comments carry no author in the plan input, and the newer text wins) and that a deferral of the missing control clears lazy-deferral triage as pre-declared (declares() in .bkit/core/engine/commands/workflow/ledgers.ts:2885-2902). Decision needed: should an issue's security non-goal, copied word for word, stay an Exempt row, or become an open question that keeps the control in scope? Options: A) keep #1178's rule (copy every item as Exempt); B) the reviewer's carve-out, where the clause turns such an item into an open question that keeps the control in scope by default and bkit-plan-scope-check step 11 reports it as CRITICAL. #1178 TASK 3 already covers the case where a Success Criteria row, Derived Test Matrix row or design item needs the item.
- LOW, deferred: 1178-plans-carry-issue-challenge-low-bkit-instructions-md-4140 — LOW build challenge finding (build-challenge-1.md TASK 3) at .bkit/instructions.md:4140: a blank Out of Scope form field (.github/ISSUE_TEMPLATE/bkit-change.yml:111-114, .bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml) reaches the plan writer as _No response_, which the copy rule would carry as an Exempt row. Done when: plan-out-of-scope copies nothing from an empty or _No response_ issue section, with the instructions.test.ts test named in the finding. Written by hand because bkit challenge merge kept one finding per Location and dropped this one.
- LOW, deferred: 1178-plans-carry-issue-challenge-low-docs-deferrals-jsonl-622 — LOW build challenge finding at docs/deferrals.jsonl:622: The owner answers deferral `1178-plans-carry-issue-challenge-security-nongoal-exempt` with B, opens `build-challenge-2.md` TASK 1 for "the two instructions.test.ts tests" its remediation points at, and finds a different finding there, because challenge round 2 rewrites both round-1 log paths in place and the two hand-written deferral rows keep their test names only in those files. Done when: The two hand-written rows `1178-plans-carry-issue-challenge-security-nongoal-exempt` (`docs/deferrals.jsonl:621`) and `1178-plans-carry-issue-challenge-low-bkit-instructions-md-4140` (`:622`) each get a same-`key` update row through `bkit ledgers append`. Each update row writes its test file and test names inline in `remediation` or `description`. Each also replaces the bare `docs/plans/202612/logs/1178-plans-carry-issue/build-challenge-{1,2}.md` reference with one pinned to the round-1 commit `c37cf6128` (`c37cf6128:docs/plans/...`), so the fix stays actionable after later rounds rewrite those paths. Today `:622` says "with the instructions.test.ts test named in the finding" and `:621` says "the two instructions.test.ts tests named in build-challenge-2.md TASK 1". This round has already overwritten `build-challenge-1.md`, so that text now lives only in git history.

## Tests

- Attempt 1: PASS, failures 0, ran `pnpm bkit:gate:static-unit-integration`

## Risks and Action Items

- BLOCKED — Text ceiling: `pnpm bkit:text:ceiling check` FAIL, prompts 79527 words vs ceiling 79483 (+44: +11 words in each of the four carriers). Cutting 44 words elsewhere would cut instruction meaning, and `raise` is owner only; the owner or coordinator must decide (`docs/plans/202612/logs/1178-plans-carry-issue/build-plan-gaps-remediate-3-1-log.md`)
- BLOCKED — Group gate: `bkit tests changed` exit 1: `agent-text-ceiling.test.ts` fails on the +44 word overrun above; `locks.test.ts` "serializes publication for one target and invocation" and `tests-base.test.ts` "requires one proven observation for each original occurrence" also failed under load, in files this change does not touch (not re-run) (`docs/plans/202612/logs/1178-plans-carry-issue/build-plan-gaps-remediate-3-1-log.md`)
- BLOCKED — Text ceiling: the manager's exact first sentence ("Copy each of the issue's `Out of Scope` items word for word, newest text winning") met the ceiling (79483, exit 0) but failed two planned tests (`plan-out-of-scope names the issue's Out of Scope section...` needs "section"; `plan-out-of-scope sends an issue item...` needs a sentence starting "Copy each item of the issue's"), which I may not edit. With "Copy each item of the issue's `Out of Scope` section ... newest text winning" both pass and the ceiling is over by 4 words (79487 vs 79483; +1 per carrier). `agent-text-ceiling.test.ts` fails on that. No borderline cut made (`docs/plans/202612/logs/1178-plans-carry-issue/build-plan-gaps-remediate-3-1-log.md`)
- BLOCKED — Planned test: instructions.test.ts "plan-out-of-scope never drops a needed issue Out of Scope item without a record" fails on that wording (`expect(pulledIn).toMatch(/names? (the|what)/)`; "naming what" does not match). Not edited; stopped per direction. ledgers.test.ts and agent-text-ceiling.test.ts not re-run this round (`docs/plans/202612/logs/1178-plans-carry-issue/build-plan-gaps-remediate-3-1-log.md`)
- Accepted: docs/plans/202612/logs/1178-plans-carry-issue/build-decision-1-1.md: Decision: Accept — the owner's choice (owner, 2026-12-07)

## Recommended Next Step

```text
/bkit-ship #1178
```
