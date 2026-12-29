# Brief: group 4 — The manager answers ask=true points and escalates only when unsure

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
- Group 3: Challenge round 1 findings — done
  - TASK 9: A ship whose deferral write fails still marks every item deferred, so the rerun lists none and merges with no needs-decision row — done
  - TASK 10: A build landed under `Publish: local` keeps its assumed accepts with no needs-decision deferral, while two docs say local landing writes one — done
  - TASK 14: The failed-deferral test reads the listing it parses, and Task 10's approved edits are verified — done
- Group 4: The manager answers ask=true points and escalates only when unsure — this group
  - TASK 11: In a managed run the manager answers the enabled plan review by `Decision order` and asks the owner only when unsure — open
  - TASK 12: A build verdict that rests on a manager answer reads CONCERNS, never PASS — open
  - TASK 13: The committed holistic-gate log names another consumer's checkout path — open

## The work

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** In a managed run the manager answers the enabled plan review by `Decision order` and asks the owner only when unsure
  - **READ:** `docs/decisions.jsonl`: the owner's rule, row `manager-answers-ask-true-points-escalates-only-when-unsure` (`bkit ledgers query --ledger=decisions --key=manager-answers-ask-true-points-escalates-only-when-unsure`).
  - **READ:** `.agents/rules.md`: § Project Rules `Shared instructions` and `Shared wording sync`; run `pnpm instructions:show --file rules.md` first; after the clause edit run the no-write report `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, and run `pnpm instructions:sync` only when the report shows this change alone.
  - **UPDATE:** `Owner-only questions` in `.bkit/instructions.md`: the clause's one home, rendered into `.bkit/core/.agents/rules.md` and `.agents/rules.md` § Manager Rules by the sync; remove "a plan review whose `ask` is `true`"; owner-only stays: a choice another rule reserves for the human (protected-file approvals, test exceptions, word-limit raises), a check that could cause harm, a higher escalation cap, an item with no recommended option, a choice `Decision order` step 7 leaves open, a departure from an owner decision or a scope change, a question you cannot classify, and accepting a verify gap or a `HIGH`, `CRITICAL` or unfixable finding.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: in § Managed-run ask-point authority, the `ask:build.plan` row moves to Group `2` with attribution `manager` (an enabled plan review is answered by the manager by `Decision order` and `Project Goals` as a `by: manager` assumption; it goes to the owner only in the escalation cases above); the Group `2` bullet says a verdict built on a manager answer reads CONCERNS and that ship and local landing report and defer every such assumption. Every other row keeps its group.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: `EXPECTED_GROUP4_COUNT` to the measured Group `4` count after the move; preserve every other check.
  - **UPDATE:** `docs/testing.md`: the authority coverage row names the taken-over test.
  - Protected edits: approved by the owner (Breaking Changes, **Sensitive-file changes for Tasks 10–12**); make only those edits.
  - **DEPENDS ON:** 10
  - **DONE WHEN:** The authority table classifies `ask:build.plan` as Group `2` `manager` and every safety row (sensitive files, test exceptions, word-limit raises, accepting a verify gap or a `HIGH`, `CRITICAL` or unfixable finding) as Group `4` `owner`; the rendered `Owner-only questions` rule no longer lists the plan review and names the escalation cases; `pnpm instructions:sync` reports no further drift; the test fails if the plan review row returns to Group `4` or any safety row leaves it.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `plan review is owner-only only when saved ask is enabled` fails on the `ask:build.plan` row still being Group `4` `owner`, or on a safety row leaving Group `4` — TASK 4's test, taken over because this task changes what it asserts

<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** A build verdict that rests on a manager answer reads CONCERNS, never PASS
  - **READ:** `docs/decisions.jsonl`: row `manager-answers-ask-true-points-escalates-only-when-unsure`, "Every verdict built on a manager answer reads CONCERNS, not PASS".
  - **READ:** `.bkit/core/engine/commands/workflow/summary.ts`: how `decision-answer` rows feed the concerns list (assumed accepts already add a concern).
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.ts`: when any `decision-answer` row that a pause of this run settled on has `by: manager`, the summary verdict is CONCERNS (never PASS) and the concerns list names each such item with its question number and decision file; an owner or headless answer keeps today's behaviour.
  - **UPDATE:** `docs/observability.md`: the summary row states that a verdict built on a manager answer reads CONCERNS.
  - **UPDATE:** `dist/commands/workflow/summary.js`: `pnpm build && git add dist/`.
  - Protected edits: approved by the owner (Breaking Changes, **Sensitive-file changes for Tasks 10–12**); make only those edits.
  - **DONE WHEN:** A build whose only non-PASS input is a `by: manager` decision answer gets a CONCERNS summary listing that item, and the same run with the answer `by: owner` keeps PASS.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a manager-answered item keeps the verdict at CONCERNS` fails on a summary whose only decision answer is `by: manager` reading PASS, or not naming the manager-answered item.

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** The committed holistic-gate log names another consumer's checkout path
  - **UPDATE:** `docs/plans/202612/logs/1335-plan-review-ignores/build-holistic-gate-1-1.md`: on line 10, replace the lock holder's checkout path with `a consumer checkout`; change nothing else in the line. Then `git grep -n -F` the same path prefix over this branch's changed files (`git diff --name-only dev...HEAD`) and replace any other hit the same way. Write the consumer's name nowhere: not in this plan, a log, a ledger row, a commit message or a tracker comment.
  - **UPDATE:** `docs/deferrals.jsonl`: append one row under the existing key `1335-plan-review-ignores-challenge-out-of-goal-docs-plans-202612-logs-1335-plan-review-ignores-build-holistic-gate-1-1-md-10-8f796fde` that closes it as fixed (`bkit ledgers append`, `.bkit/jsonl.md` § Write Idiom).
  - **DONE WHEN:** No file this branch changes holds the other consumer's checkout path or name, and the deferral key's latest row is closed as fixed.
  - **TEST FIRST:** n/a — a committed log redaction under `.agents/rules.md` § Project Rules `Consumer names`; no behaviour changes, and the redaction is checked by the `git grep` above.

<!-- bkit:task 13 end -->

### Earlier tasks this group depends on

- TASK 10 (group 3, done): A build landed under `Publish: local` keeps its assumed accepts with no needs-decision deferral, while two docs say local landing writes one — `.bkit/core/.bkit/workflows.md`, `docs/observability.md`

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Conditional managed authority and landing reporting | `.bkit/core/.bkit/workflows.md`, `.bkit/instructions.md`, `.bkit/core/.agents/rules.md` | Search build.plan, ship.confirm-assumed, Decide or ask; inspect source table and shared rule variants | Existing authority table and shared clause | EXTEND | Retain owner-only real questions, remove redundant ship ask and point landing to ship's list-and-defer route in one sentence. Task 4. |
| Ship deferral and summary | `.bkit/core/workflows/bkit-ship.md`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/engine/commands/workflow/summary.ts` | Search Confirm Assumed Items, Needs your confirmation; read shipped section and stateAtBuild/choiceLine | pending --defer and existing summary paths | EXTEND | Reuse headless deferral route for every ship. Task 3. |
| Tests and reference documentation | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | EXTEND | Modify this existing file in Task 4; preserve unrelated contracts. |

Reuse Inventory rows left out: 2; Architecture entries left out: 0 — read them in docs/plans/202612/1335-plan-review-ignores-plan.md § Reuse Inventory and § Architecture & Component Changes.
