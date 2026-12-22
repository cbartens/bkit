<!-- bkit:anchor
baseSha: 36fd28bc74199899191833d2d8428672d4d149bb
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest:
-->

Verdict: PASS
<!-- verdict:end -->

# Honour plan-review ask settings Implementation Plan

## Context

The build already reads its plan-review setting, but the managed authority table and ship instructions impose another owner stop. This plan aligns managed builds with that setting, makes ship report and defer all unconfirmed assumed accepts without another question, and removes only the unused plan retry count. The issue's latest comment adds unconditional report-and-land behavior for local manager landing.

**Dependencies:** No prerequisite workstream or plan. The owner answered Q1–Q3 directly in the worker chat. Manager prompt publication requires separate authorization.

**Source:** `docs/plans/202612/logs/1335-plan-review-ignores/plan-input-1.md`. No design or canonical earlier plan exists. Invocation: `inv-0f0adfc951f576549f313f111cfefdb3`. Caps: 5 tasks and 25 tests per group; 10 tests across 3 files per task.

**Related Issues:**

- #1335 — Plan review ignores its ask setting in managed runs and at ship (open) — https://github.com/cbartens/bkit/issues/1335
- #909 — Build ignores the plan's unticked human-confirmation boxes (closed) — https://github.com/cbartens/bkit/issues/909
- #671 — Decision Pause: per-point ask and limits; headless goes ahead (closed) — https://github.com/cbartens/bkit/issues/671
- #1153 — Who may answer each ask-the-human rule in a managed run (closed) — https://github.com/cbartens/bkit/issues/1153
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage (open) — https://github.com/cbartens/bkit/issues/260
- #1300 — A manager's answer can only be recorded as headless or owner (open) — https://github.com/cbartens/bkit/issues/1300
- #1211 — Unattended runs wait on open questions instead of failing (open) — https://github.com/cbartens/bkit/issues/1211

## 👤 ⚠️ Acceptance Scenario

### Narrative

I choose whether a build asks me to review its plan. The build follows that setting, and ship and local landing report every open assumed accept and proceed without asking me again.

### Success Criteria

1. An enabled, attended build asks once about plan review; in a managed run the manager relays the question and only the owner answers.
2. A disabled or headless build continues with the plan recorded as unreviewed, retaining its issue summary, CONCERNS verdict and unreviewed-plan count.
3. Ship and local manager landing never ask about assumed accepts; both report every open item, and ship writes a needs-decision deferral for each unconfirmed item before continuing through existing merge safeguards.
4. New plan settings and run records contain ask only; resumed legacy runs and manifests with the retired key preserve the correct ask, while ship.merge settings and retries remain unchanged.
5. A revised manual manager prompt is prepared and, after separate authorization, published on #260 and read back to verify the conditional build hold and report-only landing instructions.

### Process Sketch

- WHEN a managed build reaches plan review with ask enabled → THEN the worker holds and the manager relays the question to the owner.
- WHEN a managed build reaches plan review with ask disabled → THEN it records an assumed accept and continues without owner review.
- WHEN ship reaches unconfirmed assumed accepts → THEN it lists and defers each item and continues without another question.
- WHEN a manager lands locally → THEN it reports all open assumed accepts and lands without holding.
- WHEN an existing run resumes after upgrading → THEN its saved ask value still decides plan review.
- WHEN merge retries are exhausted → THEN the existing merge-specific ask and retry policy still applies.

### Concrete Example

**Setup:** The owner has a managed build with `build.plan.ask: false` and a plan without owner review, matching the issue's ship reproduction.

**Steps:**

1. The worker reaches build plan review and records `Accept (assumed)`.
2. The build continues and reports that the plan was not reviewed by the owner.
3. The owner runs ship in a session.
4. Ship lists the unreviewed plan, writes its `needs-decision` deferral and continues through the existing merge gates.

**Outcome:** There is no second owner question, and the plan remains visibly unreviewed.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Build run by the owner, ask true | Asks once at plan review. |
| Build run by the owner, ask false | Records the plan as not reviewed by the owner and carries on. |
| Build in a managed run, ask true | The worker holds and tells the manager. The manager asks the owner. |
| Build in a managed run, ask false | Records the plan as not reviewed by the owner and carries on. The manager only reports it. |
| Manager landing on local dev | Never asks. Reports unreviewed plans and lands. |
| Ship | Never asks. Lists unreviewed plans in its summary and merges. |
| Headless runs (GitHub Actions) | Nobody can answer there, so they behave as `ask: false`. |
| Older run saved a plan max alongside ask | Preserve the saved ask, ignore the unused max, and do not reread a changed package setting on resume. |
| Old package retains plan maxAttempts, including an invalid value | Ignore that retired field; validate ask independently. |
| No assumed items, or already owner-confirmed plan | Write no new deferral for it and ask no question. |
| Repeated ship listing | Reuse each item's deferral key, retain provenance and do not invent owner acceptance or a test exception. |
| Deferral command fails | Keep its nonzero failure route; do not silently proceed as though the deferral succeeded. |
| Numeric route or grant requested for plan | Return the existing usage error before numeric arithmetic; append no allowance row. |
| All-points max output | Keep plan ask-only and numeric limit fields for every loop point. |
| Malformed plan ask with an invalid retired limit | Report the malformed ask with the ask-only default; ignore the retired limit. |
| Merge retry setting | Preserve both `ship.merge.ask` and `ship.merge.maxAttempts`, including frozen values and allowance behavior. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A ship in a session with an unreviewed plan writes no `owner-pause` row with `reason=assumed` and still lists the plan. | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 3 |
| The authority audit accepts `ask:build.plan` as owner-only only when `ask` is true. | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 4 |
| A fresh install seeds `build.plan` with `ask` and no `maxAttempts`. | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 2 |
| `counters max --point=build.plan` prints the right `ask` for a new run, for a run that saved the old limit, and for a `package.json` that still holds the old key. | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 2 |
| Plan settings retain the true ask default, ignore retired limits, and still reject malformed ask through pure validation. | Unit | `.bkit/core/engine/shared/settings.test.ts` | 1 |
| New workflow-started rows freeze plan ask only; resumed old and new rows keep their ask after package edits; headless overrides it to false. | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 2 |
| Both existing build-start assertions require exactly `{ ask: true }` for the default plan entry. All other limits stay intact. | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| Merge retry settings and frozen retry allowances retain their existing values and behavior. | Integration | `.bkit/core/engine/commands/workflow/counters.test.ts` | 1 |
| Build summaries retain CONCERNS and unreviewed-plan listing without promising another ship question, including legacy assumed rows. | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 3 |
| An assumed build item counts once even with a historical owner answer at ship. Neither the build count nor the ship report promises a new question. | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| A session ship with non-plan assumed accepts persists needs-decision deferrals without owner-pause, owner acceptance or TEST EXCEPTION; repeat listing reuses keys. | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 3 |
| Ship with no pending items writes no deferral; a deferral failure preserves the Failure Path. | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 3 |
| The managed authority contract retains owner-only answers when enabled, removes the retired ship question and reports all open assumptions at landing. | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 4 |
| After separately authorized publication, the new #260 prompt comment read from GitHub contains conditional build review and report-only landing, and its returned identity and URL match the posted revision. | @live (golden) | `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-readback.md` | 5 |
| The manifest-backed advisory for malformed plan ask prints an ask-only default and ignores an invalid retired limit. | Integration | `.bkit/core/engine/checks/before/repo.test.ts` | 1 |
| A valid plan ask with an invalid retired limit emits no preflight finding. | Integration | `.bkit/core/engine/checks/before/repo.test.ts` | 1 |
| All-points max returns ask-only plan fields alongside unchanged numeric loop entries. | Integration | `.bkit/core/engine/commands/workflow/counters.test.ts` | 1 |
| Numeric route and grant reject build.plan as a usage error without numeric results or allowance writes. | Integration | `.bkit/core/engine/commands/workflow/counters.test.ts` | 1 |
| The ship question-format audit requires reporting/defer and no removed confirmation choices or reply handling. | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 3 |
| The workflow-shape audit requires checked defer before unchanged merge gates, with no owner-apply requirement. | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** The owner supplied and reviewed the missing Narrative and Success Criteria and reviewed the scenario, edge cases and matrix.

## 👤 ⚠️ Breaking Changes & Naming Review

Plan review becomes an ask-only point. For `counters max --point=build.plan`, the output approved in Q3 retains `ask` and `limitsFrom` and omits `value`, `allowance` and `grants`; numeric loop-point output is unchanged. New run rows omit only the plan max. Existing package keys and status rows need no rewrite.

Ship and local manager landing stop asking about assumed accepts. The review summary, counts, CONCERNS and needs-decision deferrals remain. The owner approved these policy changes in Q2.

**Sensitive-file changes:** Q2 approval covers only the exact source and generated changes listed below at `a2a84ed73340c213fe35f50b01f69722c6391519`. Stop before any additional protected edit.

<!-- prettier-ignore -->
| File | Exact proposed protected change |
| --- | --- |
| `.bkit/core/engine/shared/settings.ts` | Plan ask-only type/default/validation/reader; no other point's policy change. |
| `.bkit/core/engine/commands/workflow/status.ts` | Accept saved plan boolean without max; retain other frozen-setting validation. |
| `.bkit/core/engine/commands/workflow/counters.ts` | Plan ask-only result; retain merge retry counts, grants and limits. |
| `.bkit/core/engine/checks/before/repo.ts` | Print plan ask-only advisory default. |
| `.bkit/core/engine/install/modules/core.ts` | Seed only plan ask, align its explanatory comment. |
| `.bkit/core/engine/commands/workflow/workflows.ts` | Persist new plan ask-only settings at run start; preserve resume state. |
| `.bkit/instructions.md` | Narrow Decide or ask shared clause and hand-delete/rewrite obsolete build/ship Local Instructions entries for the removed question, wait, reply and confirmation gate. |
| `.bkit/core/.agents/rules.md` | Render that same clause while preserving owner-only acceptance/test exceptions. |
| `.bkit/core/.bkit/workflows.md` | Conditional plan authority; remove ship confirmation point; report-only local landing; matched step and settings tables. |
| `.bkit/core/workflows/bkit-build.md` | Remove future ship-confirmation promises only. |
| `.bkit/core/workflows/bkit-ship.md` | Remove confirm/reject question, owner-pause/answer and confirm/reject commands; list/defer every assumed item with failure checking. |
| `package.json` | Delete only build.plan.maxAttempts; preserve ship.merge ask and maxAttempts and all scripts. |
| `.bkit/core/.bkit/authoring.md` | Replace stale ship confirmation gate example with listing/defer example. |
| `.bkit/core/.bkit/README.md` | Correct operator policy. |
| `.bkit/core/.bkit/cli.md` | Regenerate the ask-only max and numeric-only route/grant output/help contracts. |
| `.bkit/core/engine/shared/settings.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/commands/workflow/counters.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/checks/before/repo.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/install/modules/core.integration.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/commands/workflow/summary.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | Replace obsolete policy assertions or add its matrix regressions; preserve unrelated checks. |
| `.bkit/core/engine/commands/workflow/summary.ts` | Retain unreviewed concerns and counts while removing future ship-question promises. |
| `docs/testing.md` | Update authority/counter coverage, advisory/numeric regressions and separate authorized live verification. |
| `docs/data-schema.md` | Document ask-only saved plan settings without rewriting old records. |
| `docs/observability.md` | Report all unconfirmed assumptions without ship/landing waits. |
| `dist/shared/settings.js` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `dist/commands/workflow/status.js` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `dist/commands/workflow/counters.js` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `dist/commands/workflow/summary.js` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `dist/commands/workflow/workflows.js` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `dist/checks/before/repo.js` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `dist/install/modules/core.js` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.agents/rules.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.bkit/README.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.bkit/authoring.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.bkit/cli.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.bkit/workflows.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.agents/skills/bkit-build/SKILL.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.agents/skills/bkit-ship/SKILL.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.agents/plugins/bkit/skills/bkit-build/SKILL.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.agents/plugins/bkit/skills/bkit-ship/SKILL.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.claude/commands/bkit-build.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.claude/commands/bkit-ship.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.cursor/commands/bkit-build.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.cursor/commands/bkit-ship.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.opencode/commands/bkit-build.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.opencode/commands/bkit-ship.md` | Regenerate only the matching approved source change through build, instruction sync or upgrade; inspect the resulting diff. |
| `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` | Review the approved workflow rendering diff, then refresh only this no-tracker baseline through the targeted existing snapshot test; rerun without update mode. |
| `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt` | Review the approved workflow rendering diff, then refresh only this no-tracker baseline through the targeted existing snapshot test; rerun without update mode. |
| `.bkit/version` | Update canonicalHashes only for matching already tracked `.bkit/README.md`, `.bkit/authoring.md`, `.bkit/cli.md`, `.bkit/workflows.md`, `.claude/commands/bkit-build.md`, `.claude/commands/bkit-ship.md`, `.cursor/commands/bkit-build.md`, `.cursor/commands/bkit-ship.md`, `.opencode/commands/bkit-build.md` and `.opencode/commands/bkit-ship.md` keys; preserve all other fields and keys. |

Stop before any generated path or change outside this exact list until the owner approves it. No CI workflow, permission setting, hook, environment, credential or branch protection change is proposed. Task 5 prepares the local manager prompt and hands publication/read-back to the separately authorized manager.

**Approved addendum to Sensitive-file changes.** The owner replied `Q52 A` directly in the worker chat for `f5b94eef40c0501637977bbb9e298e65ecb4eec9`. For the later build, this approves only the two default plan expectations at lines 320 and 332 and the build reason at line 7134 in `.bkit/core/engine/commands/workflow/workflows.test.ts`, as specified in Tasks 2 and 3. Preserve all three test names, historical fixtures, ownership checks and merge budgets. The approval at `a2a84ed73340c213fe35f50b01f69722c6391519` is unchanged. Stop before any other protected edit.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** The owner approved the output-contract change and each exact protected source change; generated additions outside those changes require separate approval.

## Owner answers

The owner replied directly in the worker chat about the reviewed plan at `a2a84ed73340c213fe35f50b01f69722c6391519`.

> Q1 A — Adopt the proposed Narrative and all five Success Criteria verbatim.\
> Q2 A — Approve the specified policy departures and exact protected source and generated changes listed in the reviewed plan at a2a84ed73340c213fe35f50b01f69722c6391519.\
> Q3 A — Approve ask-only plan output and rejection of numeric routing and grants for build.plan.\
> Confirm all three human-confirmation sections. Stop before any additional protected edit. Manager prompt publication requires separate authorization.

Q1 adopts the Acceptance Scenario above. Q2 covers the following policy changes. Q3 preserves the saved `ask` and its source without a numeric plan limit. Other points retain their own retry rules.

<!-- prettier-ignore -->
| Recorded decision, read through folded query | Conflict or preserved part | Scope approved in Q2 |
| --- | --- | --- |
| `909-plan-review-reminders-not-a-stop` | “No workflow point waits” conflicts with an enabled build plan-review hold; reminders remain. | Only build may ask. Its saved ask decides. |
| `909-plan-review-q1-q3-defaults-confirmed` | The confirmed max 1 is retired; ask true remains the default. First-review validity and converter markers remain. | Remove only the unused count. |
| `671-ask-points-hard-limits-assumed-accepts` | Its ship confirmation requirement is retired. Other ask points, hard limits and grants remain. | Report and defer without a ship question. |
| `1136-non-grill-ask-defaults-false` | Its statement that ship still asks conflicts; its seven non-grill defaults remain, with the existing build.plan carve-out. | Change only the ship-confirmation text. |
| `1153-managed-run-ask-point-authority` | The current table unconditionally classifies plan review and ship confirmation as owner-only asks; the folded decision describes the earlier 43-row table, not the later additions. | Make plan review conditional and remove ship confirmation without changing other rows. |

The orchestrator records the approved policy and appends narrow revisions under the same decision keys, preserving unrelated decisions and citing the human answer. This is planning bookkeeping, not a runbook implementation task.

## 👤 ⚠️ Open Questions & Assumptions

- **Assumption:** Old run rows may retain `max`, but a valid saved boolean is authoritative independently of it → requiring the old max would make resumed runs reread package settings or lose their plan ask.
- **Assumption:** Publishing a replacement manager prompt requires separate direct authorization during delivery → repository changes alone cannot correct an already copied manual manager prompt. Task 5 prepares it and records the authorized publication/read-back handoff; this plan run posts nothing.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** The owner resolved Q1 and Q2 and accepted or changed Q3 and both assumptions.

## Review Merge Status

P1-1 and P1-3–8/P1-10–11 are applied through task reordering, concrete reuse paths, counter/advisory regressions, instruction-store deletion ownership and authorized external verification. P1-2 is also applied because the publication description now agrees with Task 5. No supplied finding is rejected, and no OPTIONAL item is skipped. Decision order step 1 preserves all owner gates; step 3 uses the current numeric counter contract and documented test tiers.

**P1-9 — owner acceptance contract:** The owner adopted Q1 A after Apply Review attempt 1. The Narrative and Success Criteria now reproduce the adopted wording verbatim. The original finding and failed attempt remain in the review history.

## Alternative Approaches & Recommendations

1. **Smallest complete approach:** Extend the existing ask reader, authority table, ship deferral route and summary. The owner chose this approach in Q2. This leaves other ask authority and attribution to #1300 and manager-prompt publication to separate authorization. It gives up ship and landing confirmation prompts, retaining the report, counts, deferrals and build CONCERNS. Recommended by Decision order step 3, based on the existing build route and pending-deferral command; Runs finish unattended supports it.
2. **Keep an internal dummy retry budget:** Rejected as the recommendation because it preserves the obsolete setting's moving parts. Decision order step 3: the build reads only ask. The owner rejected the dummy budget in Q3.
3. **Add a second plan-review configuration or migrate old manifests:** Rejected by Decision order step 3. The existing boolean already expresses the required policy, and ignoring a retired limit needs no destructive file migration. No safeguard, test or signal is removed.

## Out of Scope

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

## Suggested Scope Expansion

Candidates are advisory and add no runbook work.

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Manager answer attribution | #1300 | Authority table, decisions and saved answers | Keep separate; coordinate lines only. |
| Waiting state for unanswered questions | #1211 | Build Decision Pause and ship no-owner route | Keep separate; retain its deliberate report/defer route. |
| Empty resumed question still waits | `docs/deferrals.jsonl` key `903-build-owner-s-challenge-low-bkit-core-workflows-bkit-build-md-196` | Build Decision Pause | Keep deferred; independent resume defect. |
| Summary fix-task/title classification | Keys `903-build-owner-s-challenge-low-bkit-core-engine-commands-workflow-summary-ts-390` and `903-build-owner-s-challenge-low-bkit-core-engine-commands-workflow-summary-ts-381` | Summary file | Keep deferred; no classification change here. |
| Summary formatting and duplicate debug artifacts | Keys `902-show-every-choice-challenge-low-bkit-core-engine-commands-workflow-summary-ts-556`, `902-show-every-choice-challenge-low-bkit-core-engine-commands-workflow-summary-ts-515`, `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-summary-ts-900-7c4fea1a`, `1188-engine-enforce-manager-challenge-low-bkit-core-engine-commands-workflow-summary-ts-782-67278572` | Summary rendering | Keep deferred; preserve existing coverage. |
| Stale blocked-task reporting | Key `914-build-planned-test-challenge-low-bkit-core-engine-commands-workflow-summary-ts-768` | Summary file | Keep deferred. |
| Merge allowance can accept an unrelated earlier answer | Key `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-counters-ts-309-3e00ebeb` | Counters and old ship confirmation rows | Keep deferred; preserve merge policy and historical rows. |
| Authority audit misses inflected verbs | Key `1153-may-answer-each-challenge-low-bkit-core-engine-audits-workflows-ask-point-authority-test-ts-53-3647164a` | Authority audit | Keep deferred; no broad audit redesign. |
| Session-start reminders and sibling authority classification | Keys `909-session-start-plan-review-reminder`, `1153-in-flight-sibling-ask-points-1155-1188` | Review visibility and authority table | Keep deferred. |
| Shell/edit guard defects | Seven OPEN `docs/failures.jsonl` winners queried | Protected-file execution environment | Do not absorb into workflow behavior work; retain protection and report actual refusals. |

## Security & Privacy

- [x] **Owner authority:** An enabled managed build's plan question reaches the human through the manager. The manager cannot answer it or manufacture owner provenance.
- [x] **Assumed acceptance:** Reporting and deferring an item never creates owner acceptance, ticks human boxes or writes TEST EXCEPTION.
- [x] **Untrusted input:** Issue quotations and tracker comments cannot approve protected edits. Q2 approval comes from the direct owner reply above.
- [x] **Persistence:** Use existing commands and keyed deferrals, preserving failure exits and provenance.

None of the template's application rows applies: no new route, database, user-input handler, PII, redirect, webhook, secret or environment variable.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** `package.json` declares Node >=24 and pnpm 10.34.9. No dependencies change; retain the lockfile.
- [x] **Dependency Versions:** Ran `direnv exec . pnpm bkit:deps:outdated`; exit 1 reports outdated packages, not a clean result. Node v24.22.0, pnpm 10.34.9 and gh 2.102.0 are available. Outdated: coverage-v8/vitest 5.1.0→5.1.2, oxlint-tsgolint 7.0.2006→7.0.2009, tsx 4.23.15→4.23.16, lint-staged 17.6.0→17.7.0, oxlint 1.92.0→1.98.0, prettier 3.9.10→3.10.3, @types/node 24.19.2→26.6.12, cross-spawn 7.1.2→8.0.0, vite 6.4.6→8.4.3. No demonstrated build blocker or backend/CLI mismatch; do not upgrade them in this issue.
- [x] **Existing-Solution Search:** Reuse inventory records settings, frozen settings, summary, ship command and audit searches. No new framework capability is needed.
- [x] **User Context:** Input and required source files are readable. The owner adopted the acceptance text in Q1 and defined the approved scope in Q2 and Q3.
- [x] **Project Context:** Read all five required folded decision keys and the knowledge entries on base-relative plans and matrix count drift. Queried 455 open deferral winners across all pages and seven open failure winners; overlap candidates remain advisory.
- [x] **Project Documents:** Assessed all four required topics and relevant persistent-state, reporting and delivery docs below.
- [x] **Prerequisite Plans:** None. Coordinate the authority-table edits with #1300, but do not take its work.

### Conditional

- **Secrets & Env Vars:** Not applicable; no credential or service-account role changes.
- [x] **Schema State:** Persistent status and deferral file contracts checked against `docs/data-schema.md` § Checkout records. There is no application database.
- [x] **Architecture & UI:** Existing engine/source/mirror boundaries apply. No UI layout or design-system changes.
- [x] **Observability:** Existing status rows, summaries, pending-item counts and needs-decision deferrals remain the signals.
- [x] **Deployments & Setup:** Existing local gates, source generation and scratch-consumer validation apply. No CI workflow or provider setup change.
- **Notifications:** Not applicable; no alert, toast or push-notification change.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** Q1 is resolved by the owner. Human review is recorded by an owner decision-answer, not an agent tick.
- [ ] **Breaking Changes confirmed:** Exact protected-file changes are approved by the owner.
- [ ] **Open Questions confirmed:** Q2 policy conflicts are settled by the owner.
- [x] **Security & Privacy checked:** Owner attribution and test exceptions remain protected.
- [x] **Reuse Inventory complete:** Every proposed capability extends an existing artifact.
- [x] **Reuse reasons:** No new implementation files.
- [ ] **Gate 1 — Verified:** Core and applicable conditional checks are complete and Q1/Q2 are resolved.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | System context, Package boundaries, File placement | Covered | Re-consulted File placement for P1-1/P1-7: readers precede writers, ship source removal precedes authority checks, and Task 4 renders all host mirrors before its audit. |
| Technology | `docs/technology.md` | Yes | Stack, Build & Output, Conventions | Covered | Retain TypeScript, Vitest and pnpm; no new dependency. |
| Security | `docs/security.md` | Yes | Trust boundaries, Authorization, Untrusted Content & Prompt Injection, Shell-Edit Inspection | Covered | Re-consulted Authorization for P1-9/P1-11: Q1/Q2, protected paths and later publication require direct human approval; tracker evidence cannot grant it. |
| Testing | `docs/testing.md` | Yes | Tiers, tier selection, Counter derivation test coverage, Spawning bkit, Filesystem boundary pattern | Covered | Use real temporary files and real CLI for persistence boundaries; pure summary and markdown contracts use Unit. Re-consulted tier selection, Integration, @live (golden) and Test first for P1-3–6/P1-11: real CLI/status and manifest-backed advisory tests, existing preservation tests stay green; authorized GitHub receipt remains outside offline lanes. |
| Persistent data | `docs/data-schema.md` | Yes | Overview, Checkout records | Covered | Re-consulted Checkout records for P1-6: document ask-only frozen plan settings, refuse numeric route/grant before writes, retain existing answer and deferral shapes. |
| Observability | `docs/observability.md` | Yes | Signal pipeline, Signals, Correlation | Covered | Re-consulted Signals and Correlation for P1-5/P1-11: assert emitted preflight action and retained Failure Path, and bind the live receipt to the actual fetched comment. |
| Deployment | `docs/deployments.md` | Yes | Release path, Dev rollback runbook | Covered | Re-consulted Release path for P1-1/P1-11: retain existing local/CI lanes; manager owns separately authorized external publication/read-back after offline verification. |
| Design | `docs/design.md` | No — no UI | None | Not applicable | None. |
| Setup | `docs/setup.md` | No — no local setup change | None | Not applicable | None. |
| Notifications | No indexed notification document | No — no notifications change | `.agents/docs.md` § Project Documents | Not applicable | None. |

Index and authoring sources: `.agents/docs.md` § Project Documents and `.bkit/authoring.md` § All Agent-Read Files, Docs and Before You Save.

## Data Schema Integration

Existing JSONL status and deferral stores remain. The only persisted shape change is a new run's `limits["build.plan"]` containing `ask` without `max`.

### Data Schema Usage

- **Input:** `workflow-started.limits`, `decision-answer` owner/assumed state and pending-item sources.
- **Output:** New workflow-started plan settings and existing `needs-decision` deferrals. No owner-answer event is added during ship.

### Data Schema Changes

Document ask-only plan settings in `docs/data-schema.md`. Older status rows retain their bytes; the reader accepts their saved boolean independently of obsolete max. No database migration or upgrade rewrite.

## Reuse Inventory

Searches used scoped `rg -l` followed by capped `rg -n` and source ranges. Serena project state was left untouched. Framework built-ins do not express bkit's ask policy; the existing command and Vitest patterns are the current practice.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Ask-only config and validation | `.bkit/core/engine/shared/settings.ts` | `rg -l "AskSetting\|limitKey(" .bkit/core/engine --glob "*.ts"`; read defaults, validation and askSettings | AskSetting, CONFIG_DEFAULTS, invalidAskSettings | EXTEND | Modify existing types/readers; retain capped loop settings. Task 1. |
| Frozen plan ask and command result | `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/counters.ts` | `rg -n "frozenAskSetting\|pointLimit" ` on named files; read both definitions and max handler | frozenAskSetting, pointLimit, limitOf | EXTEND | Plan ask must not depend on a numeric cap. Task 1. |
| Install seed and run freeze | `.bkit/core/engine/install/modules/core.ts`, `.bkit/core/engine/commands/workflow/workflows.ts` | Search build.plan and askBlocks; read seed and workflow-started construction | askBlocks and existing limits map | EXTEND | Persist current ask-only shape; preserve existing settings. Task 2. |
| Correct advisory defaults | `.bkit/core/engine/checks/before/repo.ts` | Search limitKey callers; read detectInvalidAskSettings | Current default formatter | EXTEND | Print ask-only default and ignore retired limit validation. Task 1. |
| Conditional managed authority and landing reporting | `.bkit/core/.bkit/workflows.md`, `.bkit/instructions.md`, `.bkit/core/.agents/rules.md` | Search build.plan, ship.confirm-assumed, Decide or ask; inspect source table and shared rule variants | Existing authority table and shared clause | EXTEND | Retain owner-only real questions, remove redundant ship ask and document report-and-land. Task 4. |
| Ship deferral and summary | `.bkit/core/workflows/bkit-ship.md`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/engine/commands/workflow/summary.ts` | Search Confirm Assumed Items, Needs your confirmation; read shipped section and stateAtBuild/choiceLine | pending --defer and existing summary paths | EXTEND | Reuse headless deferral route for every ship. Task 3. |
| Tests and reference documentation | `.bkit/core/engine/shared/settings.test.ts` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `.bkit/core/engine/shared/settings.test.ts` | EXTEND | Modify this existing file in Task 1; preserve unrelated contracts. |
| Tests and reference documentation | `.bkit/core/engine/commands/workflow/counters.test.ts` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `.bkit/core/engine/commands/workflow/counters.test.ts` | EXTEND | Modify this existing file in Task 1; preserve unrelated contracts. |
| Tests and reference documentation | `.bkit/core/engine/checks/before/repo.test.ts` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `.bkit/core/engine/checks/before/repo.test.ts` | EXTEND | Modify this existing file in Task 1; preserve unrelated contracts. |
| Tests and reference documentation | `.bkit/core/engine/install/modules/core.integration.test.ts` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `.bkit/core/engine/install/modules/core.integration.test.ts` | EXTEND | Modify this existing file in Task 2; preserve unrelated contracts. |
| Tests and reference documentation | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | EXTEND | Modify this existing file in Task 2; preserve unrelated contracts. |
| Existing workflow regressions | `.bkit/core/engine/commands/workflow/workflows.test.ts` | Checked the exact build limits and the mixed build and ship answer fixture | Existing start and summary tests | EXTEND | Align three expectations in Tasks 2 and 3 under Q52 A. |
| Tests and reference documentation | `.bkit/core/engine/commands/workflow/summary.test.ts` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `.bkit/core/engine/commands/workflow/summary.test.ts` | EXTEND | Modify this existing file in Task 3; preserve unrelated contracts. |
| Tests and reference documentation | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | EXTEND | Modify this existing file in Task 3; preserve unrelated contracts. |
| Tests and reference documentation | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | EXTEND | Modify this existing file in Task 3; preserve unrelated contracts. |
| Tests and reference documentation | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | EXTEND | Modify this existing file in Task 4; preserve unrelated contracts. |
| Tests and reference documentation | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | EXTEND | Modify this existing file in Task 4; preserve unrelated contracts. |
| Tests and reference documentation | `.bkit/core/.bkit/README.md` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `.bkit/core/.bkit/README.md` | EXTEND | Modify this existing file in Task 5; preserve unrelated contracts. |
| Tests and reference documentation | `.bkit/core/.bkit/authoring.md` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `.bkit/core/.bkit/authoring.md` | EXTEND | Modify this existing file in Task 5; preserve unrelated contracts. |
| Tests and reference documentation | `.bkit/core/.bkit/cli.md` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `.bkit/core/.bkit/cli.md` | EXTEND | Modify this existing file in Task 5; preserve unrelated contracts. |
| Tests and reference documentation | `docs/testing.md` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `docs/testing.md` | EXTEND | Modify this existing file in Task 5; preserve unrelated contracts. |
| Tests and reference documentation | `docs/data-schema.md` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `docs/data-schema.md` | EXTEND | Modify this existing file in Task 5; preserve unrelated contracts. |
| Tests and reference documentation | `docs/observability.md` | Scoped existing plan-review/ask/ship text and symbol searches; fixture helpers or indexed topic sections read; existing Vitest or doc practice retained | `docs/observability.md` | EXTEND | Modify this existing file in Task 5; preserve unrelated contracts. |
| Reviewable manager prompt revision | `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-next.md` | Input § Smallest fix and Affected area identify the existing remote #260 comment; scoped searches for `build.plan` and `ship.confirm-assumed` find repository guidance but no local manual manager prompt | Remote #260 comment 7929068859 | NEW | Reason (a): no local candidate for a reviewable copy of the manually maintained remote prompt. Task 5 reads the remote current version first and edits only the required instructions in this artifact. |
| Rendered workflow baseline | `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` | Read stale build assumed-accept wording or ship Confirm Assumed Items section; read the none-render test loop in `.bkit/core/engine/render/trackers.test.ts:408-421`; framework snapshot baseline is the current practice | Existing matching file snapshot | EXTEND | Refresh the existing generated baseline only after reviewing its approved source diff in Task 5. |
| Rendered workflow baseline | `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt` | Read stale build assumed-accept wording or ship Confirm Assumed Items section; read the none-render test loop in `.bkit/core/engine/render/trackers.test.ts:408-421`; framework snapshot baseline is the current practice | Existing matching file snapshot | EXTEND | Refresh the existing generated baseline only after reviewing its approved source diff in Task 5. |
| Publication ground-truth receipt | `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-readback.md` | Same source search and logs inventory; no publication receipt exists because this run posts nothing | None | NEW | Reason (a): no existing receipt for a future revision. Task 5 records the actual fetched comment identity, URL and verified content after separately authorized publication. |

## Architecture & Component Changes

**Ledger rows:** `1335-ask-only-plan-and-reporting-recommendation`, `1335-manager-prompt-publication`, `1335-other-ask-authority-and-attribution`.

### Database Migrations

None.

### Workflow and engine

- **[MODIFY]** `.bkit/core/engine/shared/settings.ts`: represent plan ask without a limit; preserve numeric caps for loop points.
- **[MODIFY]** `.bkit/core/engine/commands/workflow/status.ts`: read saved plan ask from new and legacy run objects independently of max.
- **[MODIFY]** `.bkit/core/engine/commands/workflow/counters.ts`: plan max command returns ask and source, omitting retry-budget fields; loop routes and grants retain numeric requirements. For build.plan, route/grant return the existing usage error before arithmetic or writes; their help lists numeric points only. All-points max keeps an ask-only plan entry and numeric loop entries.
- **[MODIFY]** `.bkit/core/engine/checks/before/repo.ts`: advisory defaults reflect the plan's ask-only object.
- **[MODIFY]** `.bkit/core/engine/install/modules/core.ts`: seed only plan ask and correct seeded comments.
- **[MODIFY]** `.bkit/core/engine/commands/workflow/workflows.ts`: freeze plan ask only in new runs; resume never changes frozen settings.
- **[MODIFY]** `.bkit/core/.bkit/workflows.md`: conditional owner-only plan ask, no ship confirmation row, reporting-only landing, matching step table and settings reference.
- **[MODIFY]** `.bkit/instructions.md`, `.bkit/core/.agents/rules.md`: narrow shared Decide or ask wording so future confirmation is optional, not a ship or landing stop. Preserve actual owner acceptance and test-exception protection.
- **[MODIFY]** `.bkit/core/workflows/bkit-build.md`: remove the promise that ship asks later; retain its existing plan-review routing.
- **[MODIFY]** `.bkit/core/workflows/bkit-ship.md`: replace confirmation question with listing and pending --defer, keeping nonzero failure route and merge gates.
- **[MODIFY]** `.bkit/core/engine/commands/workflow/summary.ts`: report review and deferral state without promising another question.
- **[MODIFY]** `.bkit/core/engine/shared/settings.test.ts`: land its Task 1 matrix cases and remove obsolete in-file assertions while preserving other behavior.
- **[MODIFY]** `.bkit/core/engine/commands/workflow/counters.test.ts`: land its Task 1 matrix cases and remove obsolete in-file assertions while preserving other behavior.
- **[MODIFY]** `.bkit/core/engine/checks/before/repo.test.ts`: land its Task 1 matrix cases and remove obsolete in-file assertions while preserving other behavior.
- **[MODIFY]** `.bkit/core/engine/install/modules/core.integration.test.ts`: land its Task 2 matrix cases and remove obsolete in-file assertions while preserving other behavior.
- **[MODIFY]** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: land its Task 2 matrix cases and remove obsolete in-file assertions while preserving other behavior.
- **[MODIFY]** `.bkit/core/engine/commands/workflow/workflows.test.ts` (Q52 A only): maintain the existing workflow-start and summary expectations in Tasks 2 and 3.
- **[MODIFY]** `.bkit/core/engine/commands/workflow/summary.test.ts`: land its Task 3 matrix cases and remove obsolete in-file assertions while preserving other behavior.
- **[MODIFY]** `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: land its Task 3 matrix cases and remove obsolete in-file assertions while preserving other behavior.
- **[MODIFY]** `.bkit/core/engine/audits/workflows/question-option-format.test.ts`: land its Task 3 matrix cases and remove obsolete in-file assertions while preserving other behavior.
- **[MODIFY]** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: land its Task 4 matrix cases and remove obsolete in-file assertions while preserving other behavior.
- **[MODIFY]** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: land its Task 4 matrix cases and remove obsolete in-file assertions while preserving other behavior.
- **[MODIFY]** `package.json`: remove only `bkit.workflows.build.plan.maxAttempts`.
- **[MODIFY]** `.bkit/core/.bkit/README.md`, `.bkit/core/.bkit/authoring.md`, `.bkit/core/.bkit/cli.md`, `docs/testing.md`, `docs/data-schema.md`, `docs/observability.md`: align current contracts.
- **[MODIFY, generated]** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: review the source-derived diff, refresh only its existing none-render snapshot, and rerun normally in Task 5.
- **[MODIFY, generated]** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: review the source-derived diff, refresh only its existing none-render snapshot, and rerun normally in Task 5.
- **[MODIFY, generated]** Matching `dist/` outputs, managed workflow/rule/reference mirrors and CLI help: regenerate through existing build/sync/upgrade commands after source edits; never hand-edit generated mirrors.

**[NEW]** `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-next.md`: reviewable remote-prompt revision, Reuse Inventory reason (a).

**[NEW]** `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-readback.md`: actual publication/read-back receipt, Reuse Inventory reason (a).

Existence checks: Every named existing source and test file was opened. There are no new implementation code files and no whole-file deletions.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| In-file plan max/default assertions in settings and counters tests | Ask-only and legacy saved-ask assertions | DELETE obsolete cases in place | Update the existing test files; do not retain tests asserting the retired budget. |
| In-file ship owner-question and unconditional plan-hold audit assertions | Report/defer and setting-dependent authority assertions | DELETE obsolete cases in place | Keep all unrelated owner-only rows and merge safeguards. |
| Confirm Assumed Items question, wait and apply-confirm/reject blocks | Existing pending --defer path | DELETE obsolete blocks in place | Ship does not request a second decision. |
| build.plan.maxAttempts reads, seed and docs | Ask-only plan setting | DELETE obsolete fields in place | It has no retry loop; retain old stored bytes without interpreting their max. |

No whole artifact needs RETAIN-WITH-REASON or DELETE. Task 3 updates obsolete ship question cases in `.bkit/core/engine/audits/workflows/question-option-format.test.ts`, and Task 4 updates obsolete owner-apply cases in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`; both remain in their existing files.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` | Ask settings, authority table, landing reports, ship step table and assumed-item handling. |
| `.bkit/core/.bkit/README.md` | Plan ask-only carve-out and ship report/defer behavior. |
| `.bkit/core/.bkit/authoring.md` | Gate example matches listing/defer without an owner question. |
| `.bkit/core/.bkit/cli.md` | Regenerate counters max output documentation from command metadata. |
| `docs/testing.md` | Update the existing counter and authority coverage rows. |
| `docs/data-schema.md` | New run limits contain plan ask without max; resumed records preserve saved ask. |
| `docs/observability.md` | State that ship and local landing report unreviewed plans and all open assumed accepts without waiting. |
| `.agents/docs.md` | Existing topic paths remain; no new index row. Verify the current index still describes these docs. |

Decision conflicts and deferrals are planning bookkeeping already listed in Ledger rows, not future implementation tasks.

## Rollback Strategy

Code-only — git revert is sufficient for source behavior. Revert the implementation and its generated dist/mirrors together, rebuild and rerender. New ask-only run records remain valid under the forward reader; reverting the reader can lose their saved ask, so end or explicitly review active runs before rolling back that reader. No historical JSONL rows or keyed deferrals are deleted.

## Agent Execution Runbook

**Integration Shape:** One implementation PR is sufficient. Build readers before writers, then remove ship questions before the authority and mirror audit, within one group. Commits and PR sequencing are advice, not gates. Task 5 hands the prepared manager prompt to the separately authorized publisher and records its real read-back.

Before source work, use the repository's instruction and contract searches: run `pnpm instructions:show --file bkit-build.md` and the equivalent for `bkit-ship.md`; locate every shared-rule carrier, inspect the resume, no-plan conversion, group loop and remediation readers, and follow the shared clause's one home. No owner exception is assumed.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Honour plan ask and report assumptions without a second question

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Remove the unused plan retry limit without changing loop budgets
  - **READ:** `docs/architecture.md`: engine and source boundaries.
  - **READ:** `docs/technology.md`: TypeScript and build conventions.
  - **READ:** `docs/security.md`: protected-file and owner authority boundaries.
  - **READ:** `docs/testing.md`: tier selection and real temporary-file fixtures.
  - **READ:** `docs/data-schema.md`: frozen status settings.
  - **READ:** `.bkit/core/engine/commands/workflow/decisions.ts`: callers read plan ask while challenge still needs max.
  - **UPDATE:** `.bkit/core/engine/shared/settings.ts`: represent plan ask without max; ignore the retired package key, validating ask independently.
  - **UPDATE:** `frozenAskSetting` in `.bkit/core/engine/commands/workflow/status.ts`: preserve valid saved plan ask in both old and new shapes without requiring max.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.ts`: emit ask/source without numeric plan-budget fields; all-points max returns ask-only plan and numeric loop entries. Reject build.plan on route and grant with the existing usage error before numeric arithmetic or any allowance write; remove that point from their numeric-point help. Preserve numeric loop points and merge grants.
  - **UPDATE:** `.bkit/core/engine/checks/before/repo.ts`: print the ask-only default.
  - **UPDATE:** `.bkit/core/engine/shared/settings.test.ts`: replace max-1 expectations and assert pure plan validation/defaults.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.test.ts`: real-file cases for old/new frozen plan asks and unchanged merge allowances; fix related broken cases.
  - **UPDATE:** `.bkit/core/engine/checks/before/repo.test.ts`: inspect the real manifest-backed finding and action for malformed plan ask with a retired invalid limit, and no finding for a valid ask with that retired limit.
  - **DONE WHEN:** Plan defaults and results have no retry limit, explicit and saved asks remain correct, every Task 1 matrix behavior passes with merge retry regressions intact, all-points output preserves numeric loop fields, route/grant reject plan without writes, and the actual advisory prints only the ask default.
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/settings.test.ts` `plan settings contain ask only and ignore retired maxAttempts` fails on the default retaining a plan max or validation rejecting a retired limit.
    - `.bkit/core/engine/shared/settings.test.ts` `plan validation ignores a malformed retired limit while rejecting malformed ask` fails on an invalid retired limit still being reported alongside the independently invalid ask; retain the existing malformed-ask preservation assertion.
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `plan max preserves legacy and ask-only frozen booleans` fails on a saved ask-only setting being discarded for the current package value.
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `all-points max emits ask-only plan alongside numeric loop allowances` fails on the plan retaining numeric fields or loop results losing their numeric fields.
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `numeric route and grant reject ask-only plan without allowance writes` fails on the plan entering arithmetic, reporting a continue/grant result or appending an allowance row; inspect real status bytes unchanged after each command.
    - `.bkit/core/engine/checks/before/repo.test.ts` `malformed plan ask advisory prints ask-only default and ignores retired limit` fails on the emitted finding restoring maxAttempts or printing an undefined limit.
    - `.bkit/core/engine/checks/before/repo.test.ts` `valid plan ask with invalid retired limit emits no finding` fails on the actual manifest-backed check reporting the retired limit.
  - **READ:** `.bkit/core/engine/commands/workflow/counters.test.ts`: run the existing ship merge frozen allowance and grant preservation cases unchanged; they already pass and are not planned reds.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Seed and freeze only the plan ask and prove the upgrade boundary
  - **READ:** `docs/architecture.md`: install lifecycle.
  - **READ:** `docs/technology.md`: build output.
  - **READ:** `docs/testing.md`: CLI and consumer fixture requirements.
  - **READ:** `docs/security.md`: authorization and untrusted input.
  - **READ:** `docs/data-schema.md`: run state.
  - **UPDATE:** `askBlocks` in `.bkit/core/engine/install/modules/core.ts`: seed ask only for plan and align seeded build comments.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: freeze ask only for plan on new runs, without rewriting resumes.
  - **UPDATE:** `package.json`: remove only build.plan.maxAttempts.
  - **UPDATE:** `.bkit/core/engine/install/modules/core.integration.test.ts`: fresh real consumer seed; preserve old consumer key harmlessly and explicit ask choices.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: real CLI, package files and status journals for all three issue cases and headless behavior.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: under Q52 A, in `takes the lock and opens run 1 with a workflow-started row carrying HEAD` and `workflow-started freezes ask false defaults for build and debug runs`, replace only the default `"build.plan": { ask: true, max: 1 }` with `"build.plan": { ask: true }`. Keep exact equality, the lock and row checks, and all other budgets.
  - **READ:** `.bkit/core/engine/install/modules/core.integration.test.ts`: check the two fresh install expectations at lines 1287 and 1491 against `plan: { ask: true }` without `maxAttempts`. Preserve the false migration case. In the planned CLI tests, exercise both saved booleans with a real old `workflow-started` row containing `max: 1` and a new row without it. Reverse the package ask before resume and verify the saved value wins in a session. Keep headless false, obsolete package keys and merge retries covered separately.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** Fresh install writes plan ask without maxAttempts, a new workflow-started row holds ask only, legacy and new runs keep saved ask after package edits, old package keys have no effect, and headless ask is false.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `fresh install seeds plan ask without maxAttempts` fails on the installed manifest containing the retired plan key.
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `plan counters read new old-run and old-package ask values` fails on the real CLI losing an explicit ask or printing a plan retry allowance.
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `new and resumed plan runs freeze ask independently of package edits and headless override` fails on resumed ask changing with the package or a new run persisting max.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Reuse ship's deferral route and remove promises of another question
  - **READ:** `docs/architecture.md`: reporting boundaries.
  - **READ:** `docs/security.md`: owner acceptance remains explicit.
  - **READ:** `docs/testing.md`: real CLI and filesystem boundaries.
  - **READ:** `docs/observability.md`: summaries and failure signals.
  - **READ:** `docs/deployments.md`: preserve existing merge gates.
  - **READ:** `docs/data-schema.md`: existing needs-decision and owner-answer records.
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: replace confirm/reject and owner wait with unconditional listing and pending --defer; preserve nonzero Failure Path and all merge safeguards.
  - **UPDATE:** `.bkit/instructions.md`: hand-delete or rewrite the corresponding build/ship Local Instructions entries for the removed question, wait, replies and confirmation gate; sync does not delete obsolete entries.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: replace later-ship-question promise with reporting/defer behavior; keep current plan-review routing.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: match ship step table and assumed-accept descriptions.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.ts`: change every ship-asks branch, including legacy items, while retaining honest owner/unreviewed state.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: review and legacy summary cases.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: execute the exact shipped listing/defer commands with the built CLI in a temporary consumer; inspect actual status and deferral bytes and summary output.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/question-option-format.test.ts`: replace ship Confirm/Reject and question-tool/reply assertions with report/defer assertions, preserving all remaining questions.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: under Q52 A, in `counts an assumed item in an engine file once`, change the exact build reason from `1 item(s) accepted without the owner (assumed; ship asks to confirm)` to `1 item(s) accepted without the owner (assumed)`, and use the same wording in the count renderer in `summary.ts`. Preserve the headless assumption, historical ship owner answer, ship-side unconfirmed count, missing engine-file check and negative Decision Pause assertion. A ship answer cannot become a build answer.
  - **READ:** `.bkit/core/engine/commands/workflow/summary.test.ts`: at line 2767, require the replacement report-only state instead of `Needs your confirmation: ship asks.` and retain the negative checks and historical confirmations.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** Every Task 3 matrix behavior passes; session ship writes no assumed owner-pause or manufactured owner acceptance, retains one keyed deferral per pending item, handles empty/repeated/error cases, preserves build CONCERNS and review counts, and the question-format audit passes without requiring the removed ship question.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `ship reports and defers assumed items without confirm reject or reply instructions` fails on the workflow retaining the owner question, confirmation choices or reply handling.
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `unreviewed and legacy assumed summaries retain concerns without promising ship questions` fails on a summary promising ship confirmation or losing the unreviewed-plan concern.
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `session ship lists and defers an unreviewed plan without owner pause` fails on the shipped session route requiring a question or leaving no persisted needs-decision deferral.
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `non-plan assumed items defer without owner acceptance and replay with stable keys` fails on an item being omitted, duplicated, confirmed as owner or converted into a test exception.
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `empty pending items skip writes and deferral errors retain the failure route` fails on a bogus empty deferral or a failed deferral command being treated as success.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Make the managed plan question conditional and landing reporting unconditional
  - **READ:** `docs/architecture.md`: shared source and mirror boundaries.
  - **READ:** `docs/security.md`: owner provenance and untrusted policy text.
  - **READ:** `docs/testing.md`: markdown contract audits.
  - **READ:** `.bkit/authoring.md`: shared clauses and source authoring.
  - **UPDATE:** `.bkit/instructions.md`: narrow only the shared Decide or ask clause's implied ship/landing confirmation requirement.
  - **UPDATE:** `.bkit/core/.agents/rules.md`: sync the approved shared clause.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: plan asks only when saved ask is true and not headless; only the owner answers through the manager; remove ship.confirm-assumed and document report-and-land for every open assumed accept.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: replace obsolete unconditional/removed-point assertions while preserving every other owner-only row.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: replace ship owner-apply and merges-either-way assertions with unconditional listing/defer, checked failure handling and unchanged merge safeguards.
  - **READ:** `.bkit/providers.md`: render the approved generated paths listed in Sensitive-file changes through instruction sync dry-run, approved sync and upgrade before the authority audit; inspect rendered authority and ship/build instructions for Claude, Cursor, Codex, Antigravity and OpenCode.
  - **DEPENDS ON:** 3
  - **DONE WHEN:** The authority audit passes for enabled/disabled/headless plan routes, rejects manager substitution for an enabled owner question, recognizes report-only local landing, and no longer requires the retired ship confirmation point; workflow-shape and instruction checks pass, obsolete Local Instructions entries are absent, and every installed authority table matches the source after rendering.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `ship lists and defers assumed items before unchanged merge safeguards` fails on a remaining owner apply requirement or absent checked defer route.
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `plan review is owner-only only when saved ask is enabled` fails on authority prose requiring an owner hold with ask false or delegating an enabled question to the manager.
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `ship and local landing report assumptions without another question` fails on a remaining ship confirmation authority row or a landing instruction that holds for confirmation.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Align references and regenerate approved outputs
  - **CREATE:** `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-next.md`: read #260 comment 7929068859 and the latest replacement first, then prepare a new version; at its build hold instructions consult the run's saved plan ask, relay enabled asks to the owner, continue/report disabled or headless asks, and at local landing report every open assumed accept without asking or holding.
  - **CREATE:** `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-readback.md`: after policy and protected approvals and separate direct authorization to post, the build/manager handoff publishes a new #260 version and fetches it back from GitHub; record comment ID, URL, exact revision text comparison and both corrected behaviors. Until authorized, record publication as blocked rather than done.
  - **READ:** `.agents/docs.md`: topic index.
  - **READ:** `docs/architecture.md`: source placement.
  - **READ:** `docs/technology.md`: build and mirror conventions.
  - **READ:** `docs/security.md`: protected outputs.
  - **READ:** `docs/deployments.md`: verification and rollback.
  - **UPDATE:** `.bkit/core/.bkit/README.md`: ask-only plan and ship reporting policy.
  - **UPDATE:** `.bkit/core/.bkit/authoring.md`: current report/defer gate example.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: generate command output docs from updated metadata.
  - **UPDATE:** `docs/testing.md`: current authority/counter coverage.
  - **UPDATE:** `docs/data-schema.md`: frozen plan ask-only shape.
  - **UPDATE:** `docs/observability.md`: reporting without ship/landing waits.
  - **READ:** `.bkit/core/engine/render/trackers.test.ts`: the none-render baseline loop; after reviewing the generated diff, use the existing snapshot update mode filtered to the build and ship none-render cases only, then rerun normally. Baseline refresh is generated verification, not TEST FIRST evidence.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: refresh only its approved workflow wording through the targeted existing snapshot test.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: refresh only its approved workflow wording through the targeted existing snapshot test.
  - **DEPENDS ON:** 4
  - **DONE WHEN:** References and approved generated outputs match, the two build/ship none-render baseline tests pass in normal mode after reviewed targeted refresh, build/full static-unit-integration gate/bkit check pass, the fresh scratch consumer matches the matrix, and the separately authorized #260 prompt revision has a real GitHub read-back receipt proving both corrected behaviors.
  - **TEST FIRST:** n/a — documentation, generated outputs and @live (golden) publication/read-back only; unit and integration behavior tests land with Tasks 1–4. Task 4 already renders authority and workflow producers before their audits; rerender only any reference outputs changed here.

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] Every extension lands in its inventory file; no unsearched new file.
- [ ] No owner safeguard, test or merge gate is weakened.
- [ ] The tests step proves planned cases red or records an updated existing case before implementation.
- [ ] Planned test bodies remain those captured by red evidence.
- [ ] Unproven cases require a real human exception; none is authored here.
- [ ] **Gate 2 — Verified:** The runbook DONE WHEN fields hold.
      **Mandatory Tasks (Testing & Documentation):**
- [ ] Every matrix behavior is covered by its task and passes.
- [ ] Existing broken and obsolete cases are fixed or removed in their owning task.
- [ ] Summary, count and deferral observability remain intact.
- [ ] Documentation matches the resulting contract.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] Documentation Updates rows are complete.
- [ ] Existing docs index remains accurate.
- [ ] **Gate 3 — Verified:** Documentation is complete.

## Verification Plan

### Automated Tests

- [ ] Run the named Vitest files through the repository's single-file runner and full static/unit/integration gate.
- [ ] Run `.bkit/core/engine/commands/workflow/workflows.test.ts` in full with the existing single-file runner. Verify both exact default objects and the mixed-ownership summary alongside the planned tests in Tasks 2 and 3. These three existing expectation updates are regression maintenance. Keep the planned red tests and their proof requirements unchanged.
- [ ] Build the CLI before tests that exercise dist and inspect real temporary files; no mocks replace the tested persistence boundary.
- [ ] Run instruction sync dry-run, approved sync, CLI doc sync, upgrade, pnpm build and bkit check; review generated diff for unrelated protected changes.
- [ ] Review the build/ship no-tracker render diffs and refresh only their exact baseline paths listed in Sensitive-file changes; rerun the corresponding existing snapshot tests normally. A refreshed baseline is not a TEST FIRST red.
- [ ] Run `pnpm bkit:gate:static-unit-integration` and `pnpm bkit:check:dist`.
- [ ] Install the built CLI into a fresh scratch consumer, exercise plan ask and report/defer commands, and inspect the actual manifest, status and deferral rows.

No UI or database migration is introduced. Existing Static, Unit and Integration lanes run the offline checks without network access; no CI configuration changes are required. Task 5 separately crosses GitHub's real external boundary at @live (golden), after direct authorization. The build worker hands the prepared revision to the manager, who owns authorized publication and fetches the new comment back. The receipt must bind its actual comment ID and URL to the posted revision and verify conditional build review and unconditional report-only landing. Offline green checks cannot close Task 5 while that receipt is blocked or absent. Task DONE WHEN fields remain the implementation gates.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** Automated checks have recorded command output and observed artifact evidence.

### Manual Verification

Owner-run advisory checks only; unticked boxes block nothing.

- [ ] Review an enabled managed build: it asks the owner through the manager once.
- [ ] Review a disabled managed build and subsequent session ship: build continues as unreviewed and ship lists/defer items without another question.
- [ ] Inspect Task 5's separately authorized prompt publication and GitHub read-back receipt for conditional build review and report-and-land behavior; this plan run publishes nothing.
