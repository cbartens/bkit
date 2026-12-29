# Brief: group 9 — Planned tests the build took over (tests)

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
- Group 9: Planned tests the build took over — this group
  - TASK 28: Take over `owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits` from TASK 2 — open

### Skills to read

None.

## The work

<!-- bkit:task 28 start -->

- [ ] **TASK 28:** Take over `owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits` from TASK 2
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/decisions.test.ts` `owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits` fails until the change that contradicts it exists: build-plan-gaps-remediate in group 8 changed the recorded planned test from TASK 2 at blob bcc2274f3041521465d35c564e4312d4575760a7

<!-- bkit:task 28 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `decisions` helper verifies owner-only `PLAN_REVIEW` `Accept` carrying listed sensitive changes and rejects `worker`, `manager`, or generic reviews | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| whoMayAnswer and applyRecommendations enforce owner-only PLAN_REVIEW for bold-before-colon and prose-preceded sensitive lists while allowing generic prose mentions | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| whoMayAnswer and decisions apply refuse worker and manager on a generic PLAN_REVIEW for a plan with unticked Sensitive-file changes | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 11 |
| decisions check, apply and answers reject escaping or mistyped Plan headers on sensitive PLAN_REVIEW pauses | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 24 |
| Take over owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits from TASK 2 | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 28 |

### Planned tests taken over from earlier tasks

- TASK 28 `.bkit/core/engine/commands/workflow/decisions.test.ts` `owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists
