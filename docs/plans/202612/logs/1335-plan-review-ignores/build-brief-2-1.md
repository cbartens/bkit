# Brief: group 2 — Close the group 1 verify gaps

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

1. An enabled, attended build asks once about plan review; in a managed run the manager relays the question and only the owner answers.
2. A disabled or headless build continues with the plan recorded as unreviewed, retaining its issue summary, CONCERNS verdict and unreviewed-plan count.
3. Ship and local manager landing never ask about assumed accepts; both report every open item, and ship writes a needs-decision deferral for each unconfirmed item before continuing through existing merge safeguards.
4. New plan settings and run records contain ask only; resumed legacy runs and manifests with the retired key preserve the correct ask, while ship.merge settings and retries remain unchanged.
5. A revised manual manager prompt is prepared and, after separate authorization, published on #260 and read back to verify the conditional build hold and report-only landing instructions.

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
- Group 2: Close the group 1 verify gaps — this group
  - TASK 6: Make the resume test check the saved plan setting, not the whole run record — open
  - TASK 7: Publish the revised manager prompt on #260 and record the read-back — open
  - TASK 8: Check the built tool in a fresh scratch consumer — open

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Make the resume test check the saved plan setting, not the whole run record
  - **READ:** `docs/plans/202612/logs/1335-plan-review-ignores/build-plan-verify-1-1.md`: the Task 2 `not-green` gap.
  - **READ:** `docs/testing.md`: real temporary-file fixtures.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: in `new and resumed plan runs freeze ask independently of package edits and headless override`, replace the whole-file byte comparison after the resume with a check that the `workflow-started` row is unchanged. A resume appends a `session` row, which is correct. Keep every saved-ask, package-edit and headless assertion.
  - **DONE WHEN:** The test passes against the existing source, still fails if a resume changes the saved plan ask or a new run saves a plan max, and no other test in the file changes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `new and resumed plan runs freeze ask independently of package edits and headless override` fails on a resume rewriting the saved `workflow-started` row or its plan ask.

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Publish the revised manager prompt on #260 and record the read-back
  - **READ:** `docs/plans/202612/logs/1335-plan-review-ignores/build-decision-1-2.md`: the owner authorized posting a new #260 version (Q3 B, relayed by the manager as Q139 B).
  - **UPDATE:** `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-next.md`: fold in the four #260 comments posted since the 24 Dec prompts: 8025545253 (one paste per host), 8033043630 (phone access from the first turn), 8048771627 (re-read the prompt after compaction) and 8050015882 (the CLI manager reads its own usage).
  - **UPDATE:** `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-readback.md`: record the posted comment's ID and URL, the comparison of the fetched text with the posted revision, and both corrected behaviours: the build hold follows the saved plan ask, and landing goes through `/bkit-ship`.
  - **DONE WHEN:** The manager has checked the final text against the four comments and said go; the text is posted as a new #260 comment, never an edit of an existing one; the comment is fetched back from GitHub; and the receipt matches the posted revision.
  - **TEST FIRST:** n/a — @live (golden) publication and read-back on GitHub; no code changes.

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Check the built tool in a fresh scratch consumer
  - **READ:** `.bkit/core/.bkit/workflows.md`: plan ask settings and ship's list-and-defer route.
  - **READ:** `docs/testing.md`: scratch-consumer verification.
  - **CREATE:** `docs/plans/202612/logs/1335-plan-review-ignores/scratch-consumer-check.md`: build the CLI, install it into a fresh scratch consumer outside the repo, then run `counters max --point=build.plan` for a new run and `decisions pending --defer` for an assumed accept. Record each command, its exit code and the manifest, status and deferral rows it wrote.
  - **DONE WHEN:** The receipt shows a fresh install seeds plan ask without `maxAttempts`, a new run saves plan ask only, and an assumed accept gets one needs-decision deferral without an owner question.
  - **TEST FIRST:** n/a — scratch-consumer verification evidence; the behaviour tests land with Tasks 1–4.

<!-- bkit:task 8 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Workflow integration tests | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | Checked the temporary consumer, manifest, status and CLI helpers. | `repo`, `write`, `read` and `jsonl` | EXTEND | Run the Task 1 counter and advisory cases and Task 2 start and resume cases here. |
| Reviewable manager prompt revision | `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-next.md` | Input § Smallest fix and Affected area identify the existing remote #260 comment; scoped searches for `build.plan` and `ship.confirm-assumed` find repository guidance but no local manual manager prompt | Remote #260 comment 7929068859 | NEW | Reason (a): no local candidate for a reviewable copy of the manually maintained remote prompt. Task 5 reads the remote current version first and edits only the required instructions in this artifact. |
| Publication ground-truth receipt | `docs/plans/202612/logs/1335-plan-review-ignores/manager-prompt-readback.md` | Same source search and logs inventory; no publication receipt exists because this run posts nothing | None | NEW | Reason (a): no existing receipt for a future revision. Task 5 records the actual fetched comment identity, URL and verified content after separately authorized publication. |
| Scratch-consumer verification receipt | `docs/plans/202612/logs/1335-plan-review-ignores/scratch-consumer-check.md` | Logs inventory for this feature; no scratch-consumer receipt exists | None | NEW | Reason (a): no existing receipt for this check. Task 8 records each command, exit code and the rows a fresh install wrote. |
