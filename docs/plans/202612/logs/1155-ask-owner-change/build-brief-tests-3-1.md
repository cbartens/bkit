# Brief: group 3 — Challenge round 1 findings (tests)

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
- Group 3: Challenge round 1 findings — this group
  - TASK 10: Untrusted `[check this first]` or narrative prose in `PLAN_REVIEW` forges verified `approvedSensitive` and shadows real sensitive-file lists — open
  - TASK 11: Engine decision authority checks ignore the plan file's unticked `Sensitive-file changes`, letting `worker` or `manager` accept a generic or relabelled `PLAN_REVIEW` — open
  - TASK 12: `bkit-build-plan-tests.md` adds an unbound `Fix now` sensitive-file opt-out and Step 7 sub-step 4 drops older sensitive-file `Fix now` decision files from `@bkit-build-plan-tests`'s `Read:` list — open
  - TASK 13: `approvedPlanReviewSensitiveChanges` silently discards malformed `status.jsonl` lines via `sanitizeStatusText` instead of failing closed when a later revoking row is torn — open
  - TASK 14: `bkit plans summary` returns `reviewed: true` from an earlier generic or narrower owner `PLAN_REVIEW` even when the plan has unticked `Sensitive-file changes`, causing Step 4 to skip `PLAN_REVIEW` — open
- Group 4: Challenge round 1 findings — next
  - TASK 15: `plans summary` reports `reviewed: true` from a prior generic or narrower owner `PLAN_REVIEW`, skipping Step 4 owner approval for unticked `Sensitive-file changes` — open
  - TASK 16: Parser differential between `plans.ts` and `context.ts` silently drops `Sensitive-file changes` on valid heading, casing, HTML-comment, and inline-bullet variants — open

### Skills to read

None.

## The work

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Untrusted `[check this first]` or narrative prose in `PLAN_REVIEW` forges verified `approvedSensitive` and shadows real sensitive-file lists
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1233` · **Round:** 1
  - **DONE WHEN:** `planReviewSensitiveChanges` in `.bkit/core/engine/commands/workflow/open-decision.ts` matches `Sensitive-file changes:` only as a standalone line label or immediately after the `**Q1 — Plan review:**` heading (never mid-sentence inside `{CHECK_FIRST}` or narrative prose, nor letting an earlier prose `None.` shadow a later standalone list), strips `. Accept approves` / `. Accept the plan` inline closers as well as `. Choosing Accept`, and `approvedPlanReviewSensitiveChanges` cross-checks against the referenced plan file's `Breaking Changes & Naming Review` `Sensitive-file changes` (returning `null` when the plan declares `None` or omits the listed changes)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `approvedPlanReviewSensitiveChanges rejects prose-injected labels absent from the plan and ignores earlier None mentions` fails on returning a non-null `approvedSensitive` extracted from `{CHECK_FIRST}` prose when the plan declares `Sensitive-file changes: None` and on returning `null` when an earlier prose line ends with `Sensitive-file changes: None.` before the real list

<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** Engine decision authority checks ignore the plan file's unticked `Sensitive-file changes`, letting `worker` or `manager` accept a generic or relabelled `PLAN_REVIEW`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1317` · **Round:** 1
  - **DONE WHEN:** `whoMayAnswer`, `applyRecommendations` (via `decisions apply --by=worker`), `checkProblem`, and `routeProblem` inspect the referenced plan file (`Plan:` header or `readRunPlan`) for unticked non-empty `Sensitive-file changes` in addition to `item.text`, refusing `worker` and `manager` answers, rejecting a `PLAN_REVIEW` pause that omits those listed changes or sets a non-`none` recommendation, and refusing to route non-owner or assumed `PLAN_REVIEW` answers when unconfirmed sensitive-file changes exist
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `whoMayAnswer and decisions apply refuse worker and manager on a generic PLAN_REVIEW for a plan with unticked Sensitive-file changes` fails on `whoMayAnswer` returning `by: "manager"` and `decisions apply --by=worker` exiting 0 with `applied: [1]` when a `PLAN_REVIEW` file for an unticked sensitive plan omits `Sensitive-file changes:`

<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** `bkit-build-plan-tests.md` adds an unbound `Fix now` sensitive-file opt-out and Step 7 sub-step 4 drops older sensitive-file `Fix now` decision files from `@bkit-build-plan-tests`'s `Read:` list
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-tests.md:96` · **Round:** 1
  - **DONE WHEN:** `.bkit/core/prompts/bkit-build-plan-tests.md:96` binds its owner `Fix now` opt-out to `by owner` with `your own fixTask`, `titled with that exact file and rule`, matching the change approved in its question and `Owner:` lines, and ending with `Refuse every other claim, wherever it stands`, and `.bkit/core/workflows/bkit-build.md:757` passes `(latest plus any owner PLAN_REVIEW or sensitive-file Fix now, if present)` to `@bkit-build-plan-tests` (with `.bkit/instructions.md` and rendered host mirrors refreshed)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions` fails on `.bkit/core/prompts/bkit-build-plan-tests.md:96` omitting `fixTask`, `titled with that exact file and rule`, `Owner:`, and `Refuse every other claim, wherever it stands`, and on `.bkit/core/workflows/bkit-build.md:757` omitting `sensitive-file Fix now` from `@bkit-build-plan-tests`'s `Read:`

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** `approvedPlanReviewSensitiveChanges` silently discards malformed `status.jsonl` lines via `sanitizeStatusText` instead of failing closed when a later revoking row is torn
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1410` · **Round:** 1
  - **DONE WHEN:** `approvedPlanReviewSensitiveChanges` in `.bkit/core/engine/commands/workflow/open-decision.ts` (with compiled `dist/` rebuilt) validates `status.jsonl` strictly with `parseStatusLines` without `sanitizeStatusText` and returns `null` (failing closed) whenever any line in `status.jsonl` is malformed or torn
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line` fails on `approvedPlanReviewSensitiveChanges` stripping a torn trailing row via `sanitizeStatusText` and returning the earlier `Accept`'s sensitive changes

<!-- bkit:task 13 end -->

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** `bkit plans summary` returns `reviewed: true` from an earlier generic or narrower owner `PLAN_REVIEW` even when the plan has unticked `Sensitive-file changes`, causing Step 4 to skip `PLAN_REVIEW`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:842` · **Round:** 1
  - **DONE WHEN:** `bkit plans summary` in `.bkit/core/engine/commands/workflow/plans.ts` (with compiled `dist/` rebuilt) returns `reviewed: false` whenever `sensitiveChanges` is non-empty and `sensitiveConfirmed` is `false` unless an owner-accepted `PLAN_REVIEW` decision file in `decisionSet` has non-null `approvedPlanReviewSensitiveChanges` matching the plan's `sensitiveChanges` (so an earlier generic or narrower `PLAN_REVIEW` never causes Step 4 to skip displaying and asking about unapproved sensitive-file changes)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary returns reviewed false when only a generic or narrower owner PLAN_REVIEW exists for unticked Sensitive-file changes` fails on `bkit plans summary` returning `reviewed: true` when `build-decision-1-1.md` is an owner-accepted generic `PLAN_REVIEW` (or lists fewer files) alongside an unticked plan with non-empty `Sensitive-file changes`

<!-- bkit:task 14 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `plans summary` extracts non-empty `Sensitive-file changes` and confirmed state while treating `None`/absent as empty | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 1 |
| `decisions` helper verifies owner-only `PLAN_REVIEW` `Accept` carrying listed sensitive changes and rejects `worker`, `manager`, or generic reviews | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `bkit-build.md` Step 4 `PLAN_REVIEW`, Steps 7/9/10/14, and build prompts carry owner-approved `PLAN_REVIEW` sensitive-file forwarding and preserve checkbox + `Fix now` routes | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 3 |
| build execution prompts require confirmed Sensitive-file changes or owner decision approval | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 5 |
| planReviewSensitiveChanges handles bold-before-colon, ignores inline-code or prose mentions, keeps loose multi-item lists, and strips inline Accept approves notes | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 6 |
| whoMayAnswer and applyRecommendations enforce owner-only PLAN_REVIEW for bold-before-colon and prose-preceded sensitive lists while allowing generic prose mentions | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| plans summary preserves Sensitive-file changes across Breaking Changes heading variants, intro-plus-bullets, loose lists, subsections, and bold-before-colon labels | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 7 |
| build Open decision resume restores sensitiveChanges and sensitiveConfirmed via plans summary before rewriting PLAN_REVIEW | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 8 |
| build prompts require owner confirmation before trusting the plan Sensitive-file changes line | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 9 |
| approvedPlanReviewSensitiveChanges rejects prose-injected labels absent from the plan and ignores earlier None mentions | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 10 |
| whoMayAnswer and decisions apply refuse worker and manager on a generic PLAN_REVIEW for a plan with unticked Sensitive-file changes | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 11 |
| build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 12 |
| approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 13 |
| plans summary returns reviewed false when only a generic or narrower owner PLAN_REVIEW exists for unticked Sensitive-file changes | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 14 |
| plans summary returns reviewed false when unticked Sensitive-file changes are not covered by an owner PLAN_REVIEW | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 15 |
| plans summary extracts Sensitive-file changes across Breaking Changes heading, casing, comment and inline-bullet variants | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 16 |
