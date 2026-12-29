# Brief: group 6 — The engine lets the manager answer the plan review (#1300 clash) (tests)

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
- Group 4: The manager answers ask=true points and escalates only when unsure — done
  - TASK 11: In a managed run the manager answers the enabled plan review by `Decision order` and asks the owner only when unsure — done
  - TASK 12: A build verdict that rests on a manager answer reads CONCERNS, never PASS — done
  - TASK 13: The committed holistic-gate log names another consumer's checkout path — done
- Group 5: Challenge round 2 findings — done
  - TASK 15: A manager that runs the local-landing deferral command exactly as documented gets a usage error and writes no deferral, and the docs name no route for a non-zero exit, so the build can land with its assumed accepts undeferred — done
  - TASK 16: In a managed run the manager answers an enabled plan review, but no command records a manager answer, so the worker's only answer line records it as the owner's: the plan reads as reviewed by the owner, the build verdict reads PASS and ship and local landing defer nothing — accepted by owner — done
  - TASK 17: A later holistic-gate log names another consumer's checkout path again, and the instruction sync left four draft wordings of the Owner-only clause in the retired list — done
- Group 6: The engine lets the manager answer the plan review (#1300 clash) — this group
  - TASK 18: After #1300 landed on `dev`, its engine still treats the plan review as owner-only, so `bkit decisions apply --by=manager` refuses the plan review that this branch's authority table makes a Group 2, manager-answered point — open

## The work

<!-- bkit:task 18 start -->

- [ ] **TASK 18:** After #1300 landed on `dev`, its engine still treats the plan review as owner-only, so `bkit decisions apply --by=manager` refuses the plan review that this branch's authority table makes a Group 2, manager-answered point
  - Owner direction: https://github.com/cbartens/bkit/issues/1300#issuecomment-8087431709 ("Whichever of the two lands second merges dev first, then makes this change as an extra task in its plan"; "I approve these exact code and test changes. CHECK_HARM, UNSETTLED, UNPROVEN and CHANGED_TESTS stay owner-only."). #1335 lands second.
  - Protected edits: approved by the owner (Breaking Changes, **Sensitive-file changes for Task 18**); make only those edits.
  - **UPDATE:** `.bkit/core/engine/shared/settings.ts`: move `PLAN_REVIEW` out of `OWNER_ONLY_QUESTIONS` into `MANAGER_ANSWER_POINTS` as `PLAN_REVIEW: "build.plan"`; `CHECK_HARM`, `UNSETTLED`, `UNPROVEN` and `CHANGED_TESTS` stay in `OWNER_ONLY_QUESTIONS`.
  - **UPDATE:** `whoMayAnswer` in `.bkit/core/engine/commands/workflow/open-decision.ts`: return `{ by: "manager", point: "ask:build.plan" }` for a plan review's `Accept`, as for its other options.
  - **UPDATE:** `dist/shared/settings.js`: regenerate through `pnpm build`; only the matching source change.
  - **UPDATE:** `dist/commands/workflow/open-decision.js`: regenerate through `pnpm build`; only the matching source change.
  - **UPDATE:** `docs/plans/202612/1300-manager-s-answer-plan.md`: where it calls `build.plan` owner-only or names a manager refusal of the plan review (Success Criteria 2, the Process Sketch owner-only list, Concrete Example steps 4-5, the Derived Test Matrix rows and the TEST FIRST lines naming the two turned tests), state that the manager answers the plan review, with the turned test names; leave its logs unchanged.
  - **UPDATE:** `docs/data-schema.md`: wherever it still calls `build.plan` owner-only, match the change; edit nothing else.
  - **UPDATE:** `docs/testing.md`: wherever it still calls `build.plan` owner-only or names the two old test names, match the change; edit nothing else.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: wherever it still calls `build.plan` owner-only, match the change; edit nothing else.
  - **DONE WHEN:** `bkit decisions apply --by=manager` on a `Question: PLAN_REVIEW` / `From: plan` decision file records the manager's answer (`by: manager`, assumed) for `Accept` and `Stop`, and refuses nothing for it; the four other owner-only questions still refuse `--by=manager`; the authority-table parity test passes with `build.plan` in Group 2; no doc still calls the plan review owner-only.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a plan review's Accept is the manager's and names ask:build.plan` fails because `whoMayAnswer` returns `{ by: "owner", point: "ask:build.plan" }` for `Accept` and `Stop` on a `PLAN_REVIEW` pause; it turns round, and replaces, the `dev` test `a plan review is the owner's and names ask:build.plan` (owner-approved).
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager records a plan review's Accept and names ask:build.plan` fails because `apply --by=manager --answer=Q1=A --step=5` on a plan review exits 7 and writes no `decision-answer` row, where it must exit 0 and write one row with `by: manager`, `point: build.plan`, `assumed: true`; it turns round, and replaces, the `dev` test `apply --by=manager refuses a plan review and names ask:build.plan` (owner-approved).
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `the engine's who-may-answer points match the authority table groups` fails because `OWNER_ONLY_QUESTIONS` lists `PLAN_REVIEW`, so `ask:build.plan` must be a Group 4 row while the table holds it in Group 2; its owner-only key list drops `PLAN_REVIEW`.

<!-- bkit:task 18 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The authority audit accepts `ask:build.plan` as owner-only only when `ask` is true. | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 4 |
| The managed authority contract retains owner-only answers when enabled, removes the retired ship question and reports all open assumptions at landing. | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 4 |
| local landing claims a deferral only where a command writes it | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 10 |
| plan review is owner-only only when saved ask is enabled | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 11 |
| a plan review's Accept is the manager's and names ask:build.plan | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 18 |
| apply --by=manager records a plan review's Accept and names ask:build.plan | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 18 |
| the engine's who-may-answer points match the authority table groups | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 18 |

### Planned tests that already exist

- TASK 18 `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `the engine's who-may-answer points match the authority table groups` — exists at `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:2596`; update that test in place: add expectations, never remove or loosen one
