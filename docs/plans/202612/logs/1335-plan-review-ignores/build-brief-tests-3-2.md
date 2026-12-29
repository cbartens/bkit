# Brief: group 3 — Challenge round 1 findings (tests)

Plan: Honour plan-review ask settings Implementation Plan

## Why and what

### Context

The build already reads its plan-review setting, but the managed authority table and ship instructions impose another owner stop. This plan aligns managed builds with that setting, makes ship report and defer all unconfirmed assumed accepts without another question, and removes only the unused plan retry count. The issue's latest comment adds unconditional report-and-land behavior for local manager landing.

**Dependencies:** No prerequisite workstream or plan. The owner answered Q1–Q3 directly in the worker chat. Manager prompt publication requires separate authorization. The plan keeps `--by=headless`; if #1300 lands first, the build follows its `--by=worker` rename.

**Source:** `docs/plans/202612/logs/1335-plan-review-ignores/plan-input-1.md`. No design or canonical earlier plan exists. Invocation: `inv-0f0adfc951f576549f313f111cfefdb3`. Caps: 5 tasks and 25 tests per group; 10 tests across 3 files per task.

**Related Issues:**

- #1335 — Plan review ignores its ask setting in managed runs and at ship (open) — https://github.com/cbartens/bkit/issues/1335
- #909 — Build ignores the plan's unticked human-confirmation boxes (closed) — https://github.com/cbartens/bkit/issues/909
- #671 — Decision Pause: per-point ask and limits; headless goes ahead (closed) — https://github.com/cbartens/bkit/issues/671
- #1153 — Who may answer each ask-the-human rule in a managed run (closed) — https://github.com/cbartens/bkit/issues/1153
- #260 — Create and refine the bkit-manage prompt (open) — https://github.com/cbartens/bkit/issues/260
- #1347 — Feature: Coordinate milestone workstreams with /bkit-manage (open) — https://github.com/cbartens/bkit/issues/1347
- #1300 — A manager's answer can only be recorded as headless or owner (open) — https://github.com/cbartens/bkit/issues/1300
- #1211 — Unattended runs wait on open questions instead of failing (open) — https://github.com/cbartens/bkit/issues/1211

### Narrative

I choose whether a build asks me to review its plan. The build follows that setting, and ship and local landing report every open assumed accept and proceed without asking me again.

### Success Criteria

1. An enabled, attended build asks once about plan review; in a managed run the manager answers it by `Decision order` and `Project Goals` as a `by: manager` assumption, and asks the owner only when unsure (no recommended option, `Decision order` step 7 leaves it open, a departure from an owner decision or a scope change, or a question it cannot classify).
2. A disabled or headless build continues with the plan recorded as unreviewed, retaining its issue summary, CONCERNS verdict and unreviewed-plan count.
3. Ship and local manager landing never ask about assumed accepts; both report every open item, and both write a needs-decision deferral for each unconfirmed item (`bkit decisions pending --defer`, with `--root=<worktree>` at local landing) before continuing through existing merge safeguards.
4. New plan settings and run records contain ask only; resumed legacy runs and manifests with the retired key preserve the correct ask, while ship.merge settings and retries remain unchanged.
5. A revised manual manager prompt is prepared and, after separate authorization, published on #260 and read back to verify the conditional build hold and the landing instructions. The manager publishes the later version that adds the manager-answered plan review and local landing's `decisions pending --defer --root=<worktree>`; this build does not.
6. Safety items stay owner-only in a managed run: protected-file approvals, accepting a `HIGH`, `CRITICAL` or unfixable finding or a verify gap, test exceptions and word-limit raises. Every verdict built on a manager answer reads CONCERNS, never PASS.

### Out of Scope

The issue has no separate Out of Scope heading. Its explicit exclusion and this assignment's publication restriction are recorded below.

<!-- prettier-ignore -->
| Excluded item | Why Exempt or pulled in | Where it belongs |
| --- | --- | --- |
| This leaves out who may answer the other ask points, and how a manager's answer is recorded ([#1300 — A manager's answer can only be recorded as headless or owner](https://github.com/cbartens/bkit/issues/1300)). | Exempt — explicit issue exclusion; deferral `1335-other-ask-authority-and-attribution`, `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-counters-ts-309-3e00ebeb`, `1335-unrelated-summary-formatting`, `1335-shell-edit-guard-defects`. | #1300. |
| Unrelated-answer merge allowance repair | Exempt — review-2 OUT OF SCOPE; existing deferral `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-counters-ts-309-3e00ebeb` remains open. | Its existing counter-authorization repair cycle; preserve merge retry policy here. |
| Existing summary formatting deferrals | Exempt — review-2 OUT OF SCOPE; deferral `1335-unrelated-summary-formatting`. | A separate summary-formatting cycle; this plan changes only review/report wording and preserves formatting. |
| Shell/edit guard defects | Exempt — review-2 OUT OF SCOPE; deferral `1335-shell-edit-guard-defects`. | Existing guard failures and their own repair cycle; keep guards active and report actual refusals. |
| Publishing a new manual manager prompt on #260 during planning | pulled in — issue § Smallest fix item 3 and the manager's scope clarification require preparing and delivering the revised prompt; publication is a later separately authorized action, not a planning action. | Task 5 prepares the revision and records publication and real GitHub read-back after authorization. The premature exclusion deferral `1335-manager-prompt-publication` is CLOSED, preserving its history. |

Changing other ask points, merge retry policy, dependency versions, credentials, release automation and Serena configuration adds no requirement needed by this issue.

### Sensitive-file changes

**Sensitive-file changes:** Q47 (worker Q2) approved the 54 original rows at `a2a84ed73340c213fe35f50b01f69722c6391519`. Q52 covers only the three `workflows.test.ts` expectations below. Q62 accepted `17d38048b`, including the five Task 1 cases in `workflows.integration.test.ts`. Task 1 leaves `repo.test.ts` untouched. Q72 adds only the two generated changes marked below. Q116 replaces the Q72 rules word bound with the `dev` limit at rebase.

## Where it fits

- Group 1: Honour plan ask and report assumptions without a second question — done
  - TASK 1: Remove the unused plan retry limit without changing loop budgets — done
  - TASK 2: Seed and freeze only the plan ask and prove the upgrade boundary — gaps carried by TASK 6 — done
  - TASK 3: Reuse ship's deferral route and remove promises of another question — done
  - TASK 4: Make the managed plan question conditional and landing reporting unconditional — done
  - TASK 5: Align references and regenerate approved outputs — gaps carried by TASK 7, TASK 8 — done
- Group 2: Close the group 1 verify gaps — done
  - TASK 6: Make the resume test check the saved plan setting, not the whole run record — done
  - TASK 7: Publish the revised manager prompt on #260 and record the read-back — done
  - TASK 8: Check the built tool in a fresh scratch consumer — done
- Group 3: Challenge round 1 findings — this group
  - TASK 9: A ship whose deferral write fails still marks every item deferred, so the rerun lists none and merges with no needs-decision row — done
  - TASK 10: A build landed under `Publish: local` keeps its assumed accepts with no needs-decision deferral, while two docs say local landing writes one — done
  - TASK 14: The failed-deferral test reads the listing it parses, and Task 10's approved edits are verified — open
- Group 4: The manager answers ask=true points and escalates only when unsure — next
  - TASK 11: In a managed run the manager answers the enabled plan review by `Decision order` and asks the owner only when unsure — open
  - TASK 12: A build verdict that rests on a manager answer reads CONCERNS, never PASS — open
  - TASK 13: The committed holistic-gate log names another consumer's checkout path — open

## The work

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** The failed-deferral test reads the listing it parses, and Task 10's approved edits are verified
  - **READ:** `docs/plans/202612/logs/1335-plan-review-ignores/build-plan-verify-3-1.md`: the Task 9 `not-green` gap and the Task 10 `Sensitive files` gap.
  - **READ:** `docs/plans/202612/logs/1335-plan-review-ignores/build-decision-1-5.md`: Q1 and Q2 answers (run `bkit decisions answers --file=` on it).
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: in `a failed deferral keeps every item listed for the retry`, run the retried listing with `--json` (or read the printed table) so the test parses what the command prints; keep every assertion on the failed first `--defer`, the missing `deferred` answer row, the listed item count and the one `needs-decision` row.
  - **READ:** `.bkit/core/.bkit/workflows.md`: Task 10's local landing sentence, approved by the owner (Q159 B); change it only if it differs from the approved row.
  - **READ:** `docs/observability.md`: Task 10's local landing cell, approved the same way.
  - **READ:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: Task 10's test, approved the same way.
  - **DEPENDS ON:** 9, 10
  - **DONE WHEN:** The taken-over test passes against Task 9's code fix and still fails if `decisions pending --defer` writes a `deferred` answer row before the ledger append succeeds; Task 10's edits match the approved rows and its test passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `a failed deferral keeps every item listed for the retry` fails on a `deferred` answer row left after the failed append, or on the retried listing not showing the item — TASK 9's test, taken over because this task changes how it reads the listing

<!-- bkit:task 14 end -->

### Earlier tasks this group depends on

- TASK 9 (group 3, done): A ship whose deferral write fails still marks every item deferred, so the rerun lists none and merges with no needs-decision row
- TASK 10 (group 3, done): A build landed under `Publish: local` keeps its assumed accepts with no needs-decision deferral, while two docs say local landing writes one — `.bkit/core/.bkit/workflows.md`, `docs/observability.md`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A ship in a session with an unreviewed plan writes no `owner-pause` row with `reason=assumed` and still lists the plan. | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 3 |
| A session ship with non-plan assumed accepts persists needs-decision deferrals without owner-pause, owner acceptance or TEST EXCEPTION; repeat listing reuses keys. | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 3 |
| Ship with no pending items writes no deferral; a deferral failure preserves the Failure Path. | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 3 |
| a failed deferral keeps every item listed for the retry | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 9 |
| a failed deferral keeps every item listed for the retry | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 14 |

### Planned tests taken over from earlier tasks

- TASK 14 `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `a failed deferral keeps every item listed for the retry` — taken over from TASK 9; rewrite that test case so it fails until this task's code exists
