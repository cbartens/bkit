# Brief: group 10 — Challenge round 3 findings (tests)

Plan: Ask the owner before changing CI and other sensitive project files Implementation Plan

## Why and what

### Context

[#1155](https://github.com/cbartens/bkit/issues/1155): the initial `Sensitive files` rule and plan/build/debug prompts (Tasks 1–32 of run 1) landed on local `dev` as squash commit `417a847b4` on 15 December 2026. On 22 December 2026, `#1155` was reopened for v6.5 because approval still gets lost between plan review and build: after [#909](https://github.com/cbartens/bkit/issues/909) made the recorded owner `decision-answer` row the evidence of plan review, `Breaking Changes confirmed` checkboxes stay unticked, Step 4 `PLAN_REVIEW` can record an owner `Accept` without displaying `Sensitive-file changes`, and Steps 7, 8, 9, 10, and 14 still look only for a ticked `Breaking Changes confirmed` checkbox or a separate owner `Fix now` answer. This revision incorporates the three issue comments newer than the 15 December plan (landed note, 22 December reopen, and 27 December build-ready `change` spec).

**Related Issues:**

- #1155 — Ask the owner before changing CI and other sensitive project files — https://github.com/cbartens/bkit/issues/1155
- #909 — Build ignores the plan's unticked human-confirmation boxes — https://github.com/cbartens/bkit/issues/909
- #1335 — Plan review ignores the `ask: false` setting — https://github.com/cbartens/bkit/issues/1335
- #1358 — Record owner answers with the user's permission — https://github.com/cbartens/bkit/issues/1358

---

### Narrative

When a landed plan explicitly lists `Sensitive-file changes` under `## Breaking Changes & Naming Review` and its `Breaking Changes confirmed` checkbox is left unticked, `/bkit-build` Step 4 `PLAN_REVIEW` shows those exact file-and-change entries and states that choosing `Accept` approves them. Once the owner records `Accept` (`by: owner`) on that `PLAN_REVIEW` decision file, Steps 7 (tasks/tests), 8 (group verify), 9 (gap remediation), 10 (holistic verify/remediation), and 14 (test-failure fix) recognise that approval — including across resumes — without asking for the same edit a second time. A new file, a changed edit, an assumed acceptance (`by: worker`), a manager answer (`by: manager`), or a generic `PLAN_REVIEW` that did not show the listed changes never authorises a sensitive-file edit. Existing ticked `Breaking Changes confirmed` checkboxes and per-change owner `Fix now` routes keep working unchanged.

### Success Criteria

- `bkit plans summary` surfaces non-`None` `Sensitive-file changes` (and whether `Breaking Changes confirmed` is ticked) so Step 4 `PLAN_REVIEW` displays the exact files and changes and states that `Accept` approves those listed edits.
- When `Sensitive-file changes` is non-empty and unticked, Step 4 `PLAN_REVIEW` requires an owner answer (`by: owner`, never `by: worker` or `by: manager`), even if `build.plan.ask` is `false`.
- Steps 7, 8, 9, 10, and 14 (and the corresponding build subagent prompts) recognise an owner-answered `Accept` on a `PLAN_REVIEW` decision file that explicitly listed those changes as equivalent to a ticked `Breaking Changes confirmed` box, including after resume.
- Any sensitive file not listed in that owner-approved `PLAN_REVIEW` (or with a widened/changed edit), or any `PLAN_REVIEW` answered by `worker`/`manager` or omitting the listed changes, is refused and requires explicit owner approval.
- Existing ticked `Breaking Changes confirmed` checkboxes and per-change owner `Fix now` routes continue to pass unchanged.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Any new path allow-list setting, diff scanner, or publication-time re-check | `Exempt`: settled by owner decision on 10 December 2026 (`1155-sensitive-files-simple-plan-rule`) | none |
| Changes to `/bkit-debug` standalone sensitive-file asks | `Exempt`: already shipped in run 1 (`417a847b4`) | none |

### Sensitive-file changes

**Sensitive-file changes:** None.

## Where it fits

- Group 1: Carry `PLAN_REVIEW` sensitive-file approval through build — done
  - TASK 1: Expose `Sensitive-file changes` and confirmation status from `bkit plans summary` — done
  - TASK 2: Verify owner-approved `PLAN_REVIEW` sensitive-file authorization in engine decision checks — done
  - TASK 3: Wire Step 4 `PLAN_REVIEW` display and Steps 7, 8, 9, 10, 14 + build prompt forwarding — done
  - TASK 4: Integration test, mirrors, dist, and docs sync — done
- Group 2: Challenge round 1 findings — done
  - TASK 5: Unticked `Sensitive-file changes` leak into group briefs via `briefText` and bypass `PLAN_REVIEW` owner verification in Steps 7, 8, and 9 — done
  - TASK 6: `planReviewSensitiveChanges` misses bold-before-colon and prose-preceded lists, truncates loose multi-item lists, and falsely extracts backticked prose on generic `PLAN_REVIEW` pauses — done
  - TASK 7: `sensitiveFileChanges` and `extractSensitiveChanges` silently drop or truncate `Sensitive-file changes` on real plan shapes (`## Breaking Changes`, intro plus bullets, loose lists, subsections, and bold/case variants) — done
  - TASK 8: Resuming an uncounted `PLAN_REVIEW` pause (`openDecision.questions === 0`) rewrites `build-decision-{RUN}-{DECISION}.md` with unset `SENSITIVE_CHANGES`, erasing the sensitive-file list and `Recommended: none` — done
  - TASK 9: Unconfirmed `Sensitive-file changes` in an unticked plan still authorize Steps 7 and 9 sensitive-file edits without owner approval — done
- Group 3: Challenge round 1 findings — done
  - TASK 10: Untrusted `[check this first]` or narrative prose in `PLAN_REVIEW` forges verified `approvedSensitive` and shadows real sensitive-file lists — done
  - TASK 11: Engine decision authority checks ignore the plan file's unticked `Sensitive-file changes`, letting `worker` or `manager` accept a generic or relabelled `PLAN_REVIEW` — done
  - TASK 12: `bkit-build-plan-tests.md` adds an unbound `Fix now` sensitive-file opt-out and Step 7 sub-step 4 drops older sensitive-file `Fix now` decision files from `@bkit-build-plan-tests`'s `Read:` list — gaps carried by TASK 18 — done
  - TASK 13: `approvedPlanReviewSensitiveChanges` silently discards malformed `status.jsonl` lines via `sanitizeStatusText` instead of failing closed when a later revoking row is torn — done
  - TASK 14: `bkit plans summary` returns `reviewed: true` from an earlier generic or narrower owner `PLAN_REVIEW` even when the plan has unticked `Sensitive-file changes`, causing Step 4 to skip `PLAN_REVIEW` — done
- Group 4: Challenge round 1 findings — done
  - TASK 15: `plans summary` reports `reviewed: true` from a prior generic or narrower owner `PLAN_REVIEW`, skipping Step 4 owner approval for unticked `Sensitive-file changes` — done
  - TASK 16: Parser differential between `plans.ts` and `context.ts` silently drops `Sensitive-file changes` on valid heading, casing, HTML-comment, and inline-bullet variants — done
- Group 5: Planned tests the build took over — done
  - TASK 17: Take over `owner Accept on PLAN_REVIEW carries listed CI change across build steps and resume while blocking unlisted edits` from TASK 4 — done
- Group 6: Takeover fix for TASK 12 planned test — done
  - TASK 18: Take over `build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions` from TASK 12 — done
- Group 7: Challenge round 2 findings — done
  - TASK 19: Trailing-period stripping in `PLAN_REVIEW_CLOSING_NOTE`, asymmetric set checks between `checkProblem` and `approvedPlanReviewSensitiveChanges`, and single-block truncation in `planReviewSensitiveChanges` break valid `PLAN_REVIEW` approvals and silently drop `approvedSensitive` in Steps 7, 9, and 14 — done
  - TASK 20: `sensitiveFileChanges`, `extractSensitiveChanges`, and `stripFencesAndComments` in `plan-blocks.ts` silently drop unticked `Sensitive-file changes` on checklist bullets, nested or inline code fences, inline-code HTML comment spans, and loose numbered lists, and leak `None.` across multi-block sections — done
  - TASK 21: `readReferencedPlanText` and `bkit plans summary` read `Plan:` from the wrong checkout on relative worktree paths and fail open in `planUntickedSensitiveChanges` when `Plan:` points to an unreadable path — done
  - TASK 22: Restarted build runs (`RUN >= 2`) lose Run 1 owner `PLAN_REVIEW` sensitive-file approval in Steps 7, 9, and 14 because `bkit-build.md` globs only `build-decision-{RUN}-*.md` while `plans summary` skips Step 4 using prior runs — done
  - TASK 23: Fenced code examples and inline-code comment tokens in earlier plan sections spoof `Breaking Changes confirmed` or erase `Sensitive-file changes`, bypassing owner-only `PLAN_REVIEW` — done
- Group 8: Challenge round 2 findings — done
  - TASK 24: Mistyped, missing, or out-of-checkout `Plan:` headers fail open across all `PLAN_REVIEW` owner-only engine checks and allow reading plan files outside the checkout — gaps carried by TASK 28 — done
  - TASK 25: `bkit-build.md:249` and `checkProblem` (`open-decision.ts:621`) omit the standalone-line constraint for `Sensitive-file changes:` in `PLAN_REVIEW`, causing unactionable exit-6 retries when `{CHECK_FIRST}` or narrative precedes the label on Q1's first line — done
  - TASK 26: `bkit plans summary` invoked from a parent checkout with relative worktree paths validates `Plan:` against `cwd` instead of the target worktree checkout, letting a stale main-checkout plan override `reviewed` — done
  - TASK 27: `sensitiveFileChanges` silently drops numbered lists and Markdown tables after an intro line and blank line, omitting listed sensitive files from `PLAN_REVIEW` display and `checkProblem` validation — done
- Group 9: Planned tests the build took over — done
  - TASK 28: Take over `owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits` from TASK 2 — done
- Group 10: Challenge round 3 findings — this group
  - TASK 29: An owner `Accept` given before a sensitive-file list was shown approves that list, because the resume rewrites the same `PLAN_REVIEW` file and the old answer row counts for the new question — open
  - TASK 30: Plan reviews the owner already accepted turn back into unanswered ones, because every read of a recorded answer now re-checks the question against today's plan file — open
  - TASK 31: Take over the earlier planned tests that write a plan review answer by hand, so that their rows hold the `questionHash` of TASK 29 — open
  - TASK 32: A short note written straight after a one-line sensitive-file list makes `decisions check` refuse a correct question, and the message does not name the line at fault, so one failed retry ends the build — open

### Skills to read

None.

## The work

<!-- bkit:task 29 start -->
- [ ] **TASK 29:** An owner `Accept` given before a sensitive-file list was shown approves that list, because the resume rewrites the same `PLAN_REVIEW` file and the old answer row counts for the new question
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:397` · **Round:** 3
  - **DONE WHEN:** an answer to a `PLAN_REVIEW` counts only for the question text shown when it was recorded (this task also carries the same finding of the second reviewer, C3-8). Every `decision-answer` row written for `Q1` of a plan review, by `owner`, `manager`, `worker` or `ship` (`decisions pending --defer`), holds `questionHash`, set inside `answerRow` and on the worker rows that go through `appendRow`: `actionHash` (`.bkit/core/engine/ledgers/status.ts`) of the question from its `**Q1` heading to just before its first option or meta line (`PLAN_REVIEW_OPTION_OR_META`) that starts at column 0, exactly where the parser starts to read options (an indented `  A) note` does not end it), with line endings turned into `\n`, trailing spaces cut from each line and blank lines cut from the end. The fold takes the newest row for `Q1` first and checks only that row's hash; it never falls back to an older row. An `Accept` row whose `questionHash` differs from the question file's reads as unanswered for every writer; an `Accept` row without one counts only when the question has no `Sensitive-file changes:` label. A `Stop` or another rejection stands whatever its hash, until the owner answers again. After a rewrite with another text, `approvedPlanReviewSensitiveChanges` returns `null`, `plans summary` prints `reviewed: false`, `decisions apply --by=worker` lists `Q1` under `hardBlockers`, and `openDecision` asks again until the owner answers; an unchanged question keeps its approval across a resume. Only text before the first option line counts towards `approvedSensitive`, and `checkProblem` refuses a `Sensitive-file changes:` label after it, while the owner's reply appended to the file's end stays allowed. `.bkit/core/.bkit/jsonl.md` and `docs/data-schema.md` name the field and say what is hashed and what a missing value means; `jsonl.md` also says that option lines stay outside the hash, so a reworded option effect is not covered (`dist/` and mirrors rebuilt)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `an owner Accept recorded before the sensitive-file list was written does not approve the rewritten question` fails on `decisions answers` returning a non-null `approvedSensitive` after the plan and the question gain a list and `decisions counts` and `decisions check` re-run with no new answer
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `an owner Accept does not approve a PLAN_REVIEW list written after it` fails on `decisions answers` printing the new list as `approvedSensitive` after the owner accepted a different list, and after the owner accepted a review with no list
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions apply stores the questionHash of a plan review for owner, manager and worker answers` fails on the appended `decision-answer` row holding no `questionHash`, also for the row `decisions pending --defer` writes
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `line endings, trailing spaces and an appended owner reply leave the questionHash and the answer as they are` fails on the appended row holding no `questionHash`
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary returns reviewed false when the owner Accept predates the listed sensitive-file changes` fails on `reviewed: true` for the same rewritten question
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `openDecision asks again when an answered PLAN_REVIEW is rewritten with a changed sensitive-file list` fails on `openDecision` returning `null` for the rewritten file, because the old answer settles it
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a paragraph added below an unchanged sensitive-file list leaves the plan review unanswered for owner, manager and worker rows` fails on the old answer still counting for the changed question, also when the changed text stands below an indented `  A) note` line
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an answer without a questionHash counts only for a plan review with no Sensitive-file changes label` fails on the answer counting for a question whose label the reader finds no entry under
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a Sensitive-file changes label after the first option line is refused and never approved` fails on the list below the options reaching `approvedSensitive`
<!-- bkit:task 29 end -->

<!-- bkit:task 30 start -->
- [ ] **TASK 30:** Plan reviews the owner already accepted turn back into unanswered ones, because every read of a recorded answer now re-checks the question against today's plan file
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:351` · **Round:** 3
  - **DONE WHEN:** as `909-plan-review-q1-q3-defaults-confirmed` decides, reading a recorded `PLAN_REVIEW` answer (`decisionItems`, `hasOwnerPlanReview`, `openDecision`, `plans unreviewed`, `decisions pending`, the build and ship summaries) depends neither on the plan's present text nor on the plan file existing, while `decisions check`, `decisions apply` and `decisions route` still refuse a question that omits the unticked list, `approvedPlanReviewSensitiveChanges` stays `null` for it, and `plans summary` still prints `reviewed: false` for uncovered changes (`dist/` rebuilt)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed leaves out a plan whose generic PLAN_REVIEW the owner accepted while its sensitive-file list is unticked` fails on the plan being listed as waiting for review
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions pending still lists an assumed plan review when the plan has an unticked sensitive-file list` fails on `count: 0`
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an accepted plan review stays accepted after the plan gains a sensitive-file change and after the plan file is gone` fails on the answer reading as `null` once the plan text differs from the question or is missing
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `an owner Stop on a plan review stands after the question is reworded and a headless worker answers it` fails on the `Stop` row holding no `questionHash`, so the test cannot show that the reworded question has another hash; `decisions route` must still exit 6 after a headless `decisions apply --by=worker` on it
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `the newest plan review answer decides when the question returns to an earlier accepted list` fails on the `Accept` for the first list still counting once the question shows the second; after a `Stop` on the second list, the question with the first list again must read `Stop`, never the older `Accept`
<!-- bkit:task 30 end -->

<!-- bkit:task 31 start -->
- [ ] **TASK 31:** Take over the earlier planned tests that write a plan review answer by hand, so that their rows hold the `questionHash` of TASK 29
  - **DONE WHEN:** each hand-written `decision-answer` row for `Q1` of a plan review in the ten tests below holds the `questionHash` of the question in its fixture, every test keeps its name and all its other assertions, a test that expects a refusal is refused for its own reason and not for a missing hash, and all ten pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `approvedPlanReviewSensitiveChanges rejects prose-injected labels absent from the plan and ignores earlier None mentions` fails on its rows holding no `questionHash` once TASK 29 is built
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line` fails on its rows holding no `questionHash` once TASK 29 is built
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `checkProblem and approvedPlanReviewSensitiveChanges handle trailing periods, symmetrical set checks, and multi-block labels` fails on its rows holding no `questionHash` once TASK 29 is built
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `PLAN_REVIEW authority checks fail closed on mistyped, escaping, or missing Plan references` fails on its rows holding no `questionHash`, so that a missing hash hides the reason under test
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits` fails on its rows holding no `questionHash` once TASK 29 is built
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions check, apply and answers reject escaping or mistyped Plan headers on sensitive PLAN_REVIEW pauses` fails on its rows holding no `questionHash`, so that a missing hash hides the reason under test
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary returns reviewed false when only a generic or narrower owner PLAN_REVIEW exists for unticked Sensitive-file changes` fails on its rows holding no `questionHash` once TASK 29 is built
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary returns reviewed false when unticked Sensitive-file changes are not covered by an owner PLAN_REVIEW` fails on its rows holding no `questionHash` once TASK 29 is built
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary resolves owner PLAN_REVIEW against the worktree checkout when invoked from another cwd` fails on its rows holding no `questionHash` once TASK 29 is built
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary resolves Plan headers against the target worktree checkout rather than cwd` fails on its rows holding no `questionHash` once TASK 29 is built
<!-- bkit:task 31 end -->

<!-- bkit:task 32 start -->
- [ ] **TASK 32:** A short note written straight after a one-line sensitive-file list makes `decisions check` refuse a correct question, and the message does not name the line at fault, so one failed retry ends the build
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:716` · **Round:** 3
  - **DONE WHEN:** when the question and the plan's list differ, the `checkProblem` message quotes the first question line that is not in the plan, or the first plan line the question lacks, and says to put a note in its own paragraph after a blank line, so that the one allowed retry can correct it; the workflow wording stays as it is (`dist/` rebuilt)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list` fails on the message holding no part of `Note: Accept approves them.`
<!-- bkit:task 32 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `plans summary` extracts non-empty `Sensitive-file changes` and confirmed state while treating `None`/absent as empty | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 1 |
| `decisions` helper verifies owner-only `PLAN_REVIEW` `Accept` carrying listed sensitive changes and rejects `worker`, `manager`, or generic reviews | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| planReviewSensitiveChanges handles bold-before-colon, ignores inline-code or prose mentions, keeps loose multi-item lists, and strips inline Accept approves notes | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 6 |
| whoMayAnswer and applyRecommendations enforce owner-only PLAN_REVIEW for bold-before-colon and prose-preceded sensitive lists while allowing generic prose mentions | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| plans summary preserves Sensitive-file changes across Breaking Changes heading variants, intro-plus-bullets, loose lists, subsections, and bold-before-colon labels | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 7 |
| approvedPlanReviewSensitiveChanges rejects prose-injected labels absent from the plan and ignores earlier None mentions | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 10 |
| whoMayAnswer and decisions apply refuse worker and manager on a generic PLAN_REVIEW for a plan with unticked Sensitive-file changes | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 11 |
| approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 13 |
| plans summary returns reviewed false when only a generic or narrower owner PLAN_REVIEW exists for unticked Sensitive-file changes | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 14 |
| plans summary returns reviewed false when unticked Sensitive-file changes are not covered by an owner PLAN_REVIEW | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 15 |
| plans summary extracts Sensitive-file changes across Breaking Changes heading, casing, comment and inline-bullet variants | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 16 |
| checkProblem and approvedPlanReviewSensitiveChanges handle trailing periods, symmetrical set checks, and multi-block labels | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 19 |
| plans summary preserves Sensitive-file changes across checklist bullets, nested fences, inline HTML comment spans, loose numbered lists, and multi-block None | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 20 |
| plans summary resolves owner PLAN_REVIEW against the worktree checkout when invoked from another cwd | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 21 |
| planUntickedSensitiveChanges and whoMayAnswer fail closed when Plan header is stale or decision path is worktree-relative | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 21 |
| PLAN_REVIEW authority checks fail closed on mistyped, escaping, or missing Plan references | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 24 |
| decisions check, apply and answers reject escaping or mistyped Plan headers on sensitive PLAN_REVIEW pauses | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 24 |
| checkProblem tells orchestrator to start Sensitive-file changes on its own line when inline after narrative | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 25 |
| plans summary resolves Plan headers against the target worktree checkout rather than cwd | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 26 |
| Take over owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits from TASK 2 | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 28 |
| an owner Accept recorded before the sensitive-file list was written does not approve the rewritten question | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 29 |
| plans summary returns reviewed false when the owner Accept predates the listed sensitive-file changes | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 29 |
| plans unreviewed leaves out a plan whose generic PLAN_REVIEW the owner accepted while its sensitive-file list is unticked | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 30 |
| decisions pending still lists an assumed plan review when the plan has an unticked sensitive-file list | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 30 |
| an accepted plan review stays accepted after the plan gains a sensitive-file change and after the plan file is gone | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 30 |
| an owner Stop on a plan review stands after the question is reworded and a headless worker answers it | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 30 |
| the newest plan review answer decides when the question returns to an earlier accepted list | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 30 |
| an owner Accept does not approve a PLAN_REVIEW list written after it | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 29 |
| decisions apply stores the questionHash of a plan review for owner, manager and worker answers | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 29 |
| line endings, trailing spaces and an appended owner reply leave the questionHash and the answer as they are | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 29 |
| openDecision asks again when an answered PLAN_REVIEW is rewritten with a changed sensitive-file list | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 29 |
| a paragraph added below an unchanged sensitive-file list leaves the plan review unanswered for owner, manager and worker rows | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 29 |
| an answer without a questionHash counts only for a plan review with no Sensitive-file changes label | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 29 |
| a Sensitive-file changes label after the first option line is refused and never approved | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 29 |
| Take over approvedPlanReviewSensitiveChanges rejects prose-injected labels absent from the plan and ignores earlier None mentions from TASK 10 | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 31 |
| Take over approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line from TASK 13 | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 31 |
| Take over checkProblem and approvedPlanReviewSensitiveChanges handle trailing periods, symmetrical set checks, and multi-block labels from TASK 19 | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 31 |
| Take over PLAN_REVIEW authority checks fail closed on mistyped, escaping, or missing Plan references from TASK 24 | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 31 |
| Take over owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits from TASK 28 | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 31 |
| Take over decisions check, apply and answers reject escaping or mistyped Plan headers on sensitive PLAN_REVIEW pauses from TASK 24 | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 31 |
| Take over plans summary returns reviewed false when only a generic or narrower owner PLAN_REVIEW exists for unticked Sensitive-file changes from TASK 14 | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 31 |
| Take over plans summary returns reviewed false when unticked Sensitive-file changes are not covered by an owner PLAN_REVIEW from TASK 15 | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 31 |
| Take over plans summary resolves owner PLAN_REVIEW against the worktree checkout when invoked from another cwd from TASK 21 | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 31 |
| Take over plans summary resolves Plan headers against the target worktree checkout rather than cwd from TASK 26 | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 31 |
| checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 32 |

### Planned tests that already exist

- TASK 29 `.bkit/core/engine/commands/workflow/decisions.test.ts` `an owner Accept recorded before the sensitive-file list was written does not approve the rewritten question` — exists at `.bkit/core/engine/commands/workflow/decisions.test.ts:12168`; update that test in place: add expectations, never remove or loosen one
- TASK 29 `.bkit/core/engine/commands/workflow/decisions.test.ts` `an owner Accept does not approve a PLAN_REVIEW list written after it` — exists at `.bkit/core/engine/commands/workflow/decisions.test.ts:12182`; update that test in place: add expectations, never remove or loosen one
- TASK 29 `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions apply stores the questionHash of a plan review for owner, manager and worker answers` — exists at `.bkit/core/engine/commands/workflow/decisions.test.ts:12191`; update that test in place: add expectations, never remove or loosen one
- TASK 29 `.bkit/core/engine/commands/workflow/decisions.test.ts` `line endings, trailing spaces and an appended owner reply leave the questionHash and the answer as they are` — exists at `.bkit/core/engine/commands/workflow/decisions.test.ts:12237`; update that test in place: add expectations, never remove or loosen one
- TASK 29 `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary returns reviewed false when the owner Accept predates the listed sensitive-file changes` — exists at `.bkit/core/engine/commands/workflow/plans.test.ts:1948`; update that test in place: add expectations, never remove or loosen one
- TASK 29 `.bkit/core/engine/commands/workflow/open-decision.test.ts` `openDecision asks again when an answered PLAN_REVIEW is rewritten with a changed sensitive-file list` — exists at `.bkit/core/engine/commands/workflow/open-decision.test.ts:3464`; update that test in place: add expectations, never remove or loosen one
- TASK 29 `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a paragraph added below an unchanged sensitive-file list leaves the plan review unanswered for owner, manager and worker rows` — exists at `.bkit/core/engine/commands/workflow/open-decision.test.ts:3491`; update that test in place: add expectations, never remove or loosen one
- TASK 29 `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an answer without a questionHash counts only for a plan review with no Sensitive-file changes label` — exists at `.bkit/core/engine/commands/workflow/open-decision.test.ts:3510`; update that test in place: add expectations, never remove or loosen one
- TASK 29 `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a Sensitive-file changes label after the first option line is refused and never approved` — exists at `.bkit/core/engine/commands/workflow/open-decision.test.ts:3527`; update that test in place: add expectations, never remove or loosen one
- TASK 30 `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed leaves out a plan whose generic PLAN_REVIEW the owner accepted while its sensitive-file list is unticked` — exists at `.bkit/core/engine/commands/workflow/plans.test.ts:1976`; update that test in place: add expectations, never remove or loosen one
- TASK 30 `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions pending still lists an assumed plan review when the plan has an unticked sensitive-file list` — exists at `.bkit/core/engine/commands/workflow/decisions.test.ts:12254`; update that test in place: add expectations, never remove or loosen one
- TASK 30 `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an accepted plan review stays accepted after the plan gains a sensitive-file change and after the plan file is gone` — exists at `.bkit/core/engine/commands/workflow/open-decision.test.ts:3545`; update that test in place: add expectations, never remove or loosen one
- TASK 32 `.bkit/core/engine/commands/workflow/open-decision.test.ts` `checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list` — exists at `.bkit/core/engine/commands/workflow/open-decision.test.ts:3561`; update that test in place: add expectations, never remove or loosen one

### Planned tests taken over from earlier tasks

- TASK 31 `.bkit/core/engine/commands/workflow/open-decision.test.ts` `approvedPlanReviewSensitiveChanges rejects prose-injected labels absent from the plan and ignores earlier None mentions` — taken over from TASK 10; rewrite that test case so it fails until this task's code exists
- TASK 31 `.bkit/core/engine/commands/workflow/open-decision.test.ts` `approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line` — taken over from TASK 13; rewrite that test case so it fails until this task's code exists
- TASK 31 `.bkit/core/engine/commands/workflow/open-decision.test.ts` `checkProblem and approvedPlanReviewSensitiveChanges handle trailing periods, symmetrical set checks, and multi-block labels` — taken over from TASK 19; rewrite that test case so it fails until this task's code exists
- TASK 31 `.bkit/core/engine/commands/workflow/open-decision.test.ts` `PLAN_REVIEW authority checks fail closed on mistyped, escaping, or missing Plan references` — taken over from TASK 24; rewrite that test case so it fails until this task's code exists
- TASK 31 `.bkit/core/engine/commands/workflow/decisions.test.ts` `owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits` — taken over from TASK 28; rewrite that test case so it fails until this task's code exists
- TASK 31 `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions check, apply and answers reject escaping or mistyped Plan headers on sensitive PLAN_REVIEW pauses` — taken over from TASK 24; rewrite that test case so it fails until this task's code exists
- TASK 31 `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary returns reviewed false when only a generic or narrower owner PLAN_REVIEW exists for unticked Sensitive-file changes` — taken over from TASK 14; rewrite that test case so it fails until this task's code exists
- TASK 31 `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary returns reviewed false when unticked Sensitive-file changes are not covered by an owner PLAN_REVIEW` — taken over from TASK 15; rewrite that test case so it fails until this task's code exists
- TASK 31 `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary resolves owner PLAN_REVIEW against the worktree checkout when invoked from another cwd` — taken over from TASK 21; rewrite that test case so it fails until this task's code exists
- TASK 31 `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary resolves Plan headers against the target worktree checkout rather than cwd` — taken over from TASK 26; rewrite that test case so it fails until this task's code exists
