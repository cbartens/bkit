# Brief: group 4 — Challenge round 1 findings (tests)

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
- Group 4: Challenge round 1 findings — this group
  - TASK 15: `plans summary` reports `reviewed: true` from a prior generic or narrower owner `PLAN_REVIEW`, skipping Step 4 owner approval for unticked `Sensitive-file changes` — open
  - TASK 16: Parser differential between `plans.ts` and `context.ts` silently drops `Sensitive-file changes` on valid heading, casing, HTML-comment, and inline-bullet variants — open
- Group 5: Planned tests the build took over — next
  - TASK 17: Take over `owner Accept on PLAN_REVIEW carries listed CI change across build steps and resume while blocking unlisted edits` from TASK 4 — open
- Group 6: Takeover fix for TASK 12 planned test — later
  - TASK 18: Take over `build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions` from TASK 12 — open

### Skills to read

None.

## The work

<!-- bkit:task 15 start -->

- [ ] **TASK 15:** `plans summary` reports `reviewed: true` from a prior generic or narrower owner `PLAN_REVIEW`, skipping Step 4 owner approval for unticked `Sensitive-file changes`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:842` · **Round:** 1
  - **DONE WHEN:** `bkit plans summary` returns `reviewed: false` whenever `sensitiveChanges` is non-empty and `sensitiveConfirmed` is `false` unless an owner-answered `PLAN_REVIEW` `Accept` in the run's decision files has `approvedPlanReviewSensitiveChanges` covering the plan's current `sensitiveChanges`, so Step 4 always opens an owner-only `PLAN_REVIEW` pause for uncovered or widened sensitive-file changes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary returns reviewed false when unticked Sensitive-file changes are not covered by an owner PLAN_REVIEW` fails on `reviewed` returning `true` when `logDir` holds only an earlier generic or narrower owner-accepted `PLAN_REVIEW`

<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** Parser differential between `plans.ts` and `context.ts` silently drops `Sensitive-file changes` on valid heading, casing, HTML-comment, and inline-bullet variants
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:2614` · **Round:** 1
  - **DONE WHEN:** `sensitiveFileChanges` in `.bkit/core/engine/commands/workflow/context.ts` aligns with `isBreakingChangesConfirmed` in `plans.ts` by matching `/^breaking changes\b/i` headings, matching `**Sensitive-file changes:**` case-insensitively, ignoring HTML comments, and preserving continuation bullet items when the label line itself opens a bullet (`- ` / `* `) while still stopping before unrelated section bullets and checkboxes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary extracts Sensitive-file changes across Breaking Changes heading, casing, comment and inline-bullet variants` fails on returning empty `sensitiveChanges` for `## Breaking Changes` and `**Sensitive-File Changes:**` and dropping the second item in an inline bullet list

<!-- bkit:task 16 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `plans summary` extracts non-empty `Sensitive-file changes` and confirmed state while treating `None`/absent as empty | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 1 |
| plans summary preserves Sensitive-file changes across Breaking Changes heading variants, intro-plus-bullets, loose lists, subsections, and bold-before-colon labels | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 7 |
| plans summary returns reviewed false when only a generic or narrower owner PLAN_REVIEW exists for unticked Sensitive-file changes | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 14 |
| plans summary returns reviewed false when unticked Sensitive-file changes are not covered by an owner PLAN_REVIEW | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 15 |
| plans summary extracts Sensitive-file changes across Breaking Changes heading, casing, comment and inline-bullet variants | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 16 |
