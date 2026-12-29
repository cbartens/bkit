Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Design Summary

## Verdict

CONCERNS

- design-apply-review CONCERNS
- design-organise CONCERNS
- 4 grill answer(s) assumed without the owner
- 8 deferral(s) from this run remain open

## Decisions Taken Without You

- design.grill Q2 Item 4 and #1137: the design assumes A) Wait for #1137 — with one plan, the whole plan is blocked by #1137 (it rewrites the same plan/design Step 12 owner-answers sub-step) and builds on top of it after it lands (ask:false, LOCAL): building on code that is about to change means doing the work twice.. Decided by step 3. Needs your confirmation at the plan's Acceptance Scenario box. (`docs/plans/202612/logs/1005-workflows-close-pull/design-grill-1.md`)
- design.grill Q3 Does the new answers command push: the design assumes A) Keep it — commit to local `dev` only, never push; the command replaces the prose without changing what it does (ask:false, LOCAL): the push rule exists on purpose, and the local-landing work in #849 and #924 owns how pushing changes.. Decided by step 2. Needs your confirmation at the plan's Acceptance Scenario box. (`docs/plans/202612/logs/1005-workflows-close-pull/design-grill-1.md`)
- design.grill Q4 Item 3, the hand-written facts files: the design assumes A) Leave the MCP-fallback facts files as they are; item 3 only merges find-or-open and the check verdict into one command (ask:false, LOCAL): the files exist only because the engine cannot reach MCP, and changing them is #1014's scope.. Decided by step 3. Needs your confirmation at the plan's Acceptance Scenario box. (`docs/plans/202612/logs/1005-workflows-close-pull/design-grill-1.md`)
- design.grill Q5 Item 5, build Step 16: the design assumes A) The design reads it and decides; if the shape does not fit, it records a deferral and suggests a follow-up issue (ask:false, LOCAL): that is what the issue asks, and Step 16 has the most condition lines (40) of the six steps.. Decided by step 3. Needs your confirmation at the plan's Acceptance Scenario box. (`docs/plans/202612/logs/1005-workflows-close-pull/design-grill-1.md`)

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| design-start-workflow | - | - | 1 | - |
| design-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1005-workflows-close-pull/design-input-1.md` |
| design-grill | - | - | 1 | `docs/plans/202612/logs/1005-workflows-close-pull/design-grill-1.md`, `docs/plans/202612/logs/1005-workflows-close-pull/design-input-1.md` |
| design-brainstorm-ideate | - | - | 1 | `docs/plans/202612/logs/1005-workflows-close-pull/design-brainstorm-ideate-1.md`, `docs/plans/202612/logs/1005-workflows-close-pull/design-brainstorm-ideate-2.md`, `docs/plans/202612/logs/1005-workflows-close-pull/design-brainstorm-ideate-3.md` |
| design-generate | - | - | 1 | `docs/plans/202612/logs/1005-workflows-close-pull/design-v1-draft.md` |
| design-review | CONCERNS | - | 1 | `docs/plans/202612/logs/1005-workflows-close-pull/design-review-1.md`, `docs/plans/202612/logs/1005-workflows-close-pull/design-review-2.md` |
| design-apply-review | CONCERNS | - | 1 | `docs/plans/202612/logs/1005-workflows-close-pull/design-v2-reviewed.md` |
| design-organise | CONCERNS | - | 1 | `docs/plans/202612/logs/1005-workflows-close-pull/design-v3-organised.md` |

## Resolved Findings

None

## Reassessed Findings

- design-review CONCERNS, remaining findings assessed by design-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| design-start-workflow | - | - | - |
| design-worktree-setup | - | - | `docs/plans/202612/logs/1005-workflows-close-pull/design-input-1.md` |
| design-grill | - | 1 | `docs/plans/202612/logs/1005-workflows-close-pull/design-grill-1.md`, `docs/plans/202612/logs/1005-workflows-close-pull/design-input-1.md` |
| design-brainstorm-ideate | - | 1 | `docs/plans/202612/logs/1005-workflows-close-pull/design-brainstorm-ideate-1.md`, `docs/plans/202612/logs/1005-workflows-close-pull/design-brainstorm-ideate-2.md`, `docs/plans/202612/logs/1005-workflows-close-pull/design-brainstorm-ideate-3.md` |
| design-generate | - | 1 | `docs/plans/202612/logs/1005-workflows-close-pull/design-v1-draft.md` |
| design-review | CONCERNS | 1 | `docs/plans/202612/logs/1005-workflows-close-pull/design-review-1.md`, `docs/plans/202612/logs/1005-workflows-close-pull/design-review-2.md` |
| design-apply-review | CONCERNS | 1 | `docs/plans/202612/logs/1005-workflows-close-pull/design-v2-reviewed.md` |
| design-organise | CONCERNS | 1 | `docs/plans/202612/logs/1005-workflows-close-pull/design-v3-organised.md` |

## Suggested Plans

### P-1: Close and pull-request steps print their route

Covers: WS-1 (Route-line notation in the completeness check), WS-2 (`prs probe --close=debug|build` read-only mode), WS-3 (`branches force-build` runs the migration scan), WS-4 (`runs gate --head --branch --wait` with its own checks), WS-5 (`prs ensure --ship-entry` and the `ship-entry` row), WS-6 (`status invocation --require-log`), WS-7 (`workflows owner-answers` and the round row), WS-8 (Debug Step 11 and build Step 16 close prose), WS-9 (Ship Step 2 prose), WS-10 (Plan Step 8 and design Step 12 owner-answers prose), WS-11 (Route-sync audit, ceilings and prose-pin mapping), WS-12 (Docs, indexes, ledgers and rendered artefacts), WS-13 (Gate run, dogfood closes and completeness comparison)
Requires: []


## Open Questions

- **Open question — who builds the debug test-round routing (issue item 2)?** #1013 already has a reviewed plan that rewrites the same debug lines (Step 3, the Loop Question and its `counters progress` checks) on top of #1000's `bkit loops next`, as the owner decided in `1013-debug-test-routing-shares-loops-next`. Keeping the item here means two plans rewrite one block. Moving it departs from Q1's "all six items in one plan" (D2).
  A) #1013 owns it; #1005 drops item 2 and records a deferral pointing at #1013 — no double work, matches the owner's decision; #1005 no longer covers every bullet of its body.
  B) #1005 keeps it and builds it on `loops next` after #1013 lands — one issue holds every close-route bullet; whatever #1013 leaves behind is redone or is a no-op.
  C) #1005 keeps it with `status route --next` as the issue text says — no wait on #1000; a second debug router against `1013-…`.
  Recommended: A — decided at Decision order step 2 by an active owner decision and #1013's reviewed plan.
  Default if unanswered: A.
- **Open question — who owns auto Step 1's `runs context` exit routing (issue item 6)?** Under Q6 these exits already go to **Failure Path** through the header **Commands** clause. #983 rewrites the same block so the failure comment can reach the issue. Moving it departs from Q1 (D3).
  A) #983 owns the block; #1005 drops item 6 — one change to `bkit-auto.md` Step 1, by the issue that also fixes the silent early failures.
  B) #1005 owns it and builds after #983 — #1005 adds a printed `route: failure-path` constant on top of #983; little value.
  C) #1005 owns it and #983 rebases onto it — #983's approved scope has to absorb a conflict in the same lines.
  Recommended: A — decided at Decision order step 1 (Q6 leaves no route to add) and step 2 (decision `983-runs-context-issue-flag-and-ci-edit-approved`).
  Default if unanswered: A.
- **Open question — who owns the ship facts-file fallback?** Ship has three hand-written MCP facts files: one at entry (Step 2) and two in the merge gate (Steps 9-10).
  A) #1005 keeps the Step 2 entry facts file unchanged inside `prs ensure`; #1003 owns the Steps 9-10 files (`runs gate --facts-file`, `prs merge --ship-retry`); #1014 owns replacing hand-written facts files everywhere — each block has one owner, and Q4 holds.
  B) #1005 also takes the Steps 9-10 facts handling — one issue for every ship facts file; collides with #1003's rewrite of those steps.
  C) #1005 replaces the Step 2 facts file now — removes one hand-written file early; departs from Q4 and takes #1014's scope.
  Recommended: A — decided at Decision order step 2 (Q4, `1003-ship-merge-gate-keeps-existing-routes`, #1014's success criteria).
  Default if unanswered: A.
- **Open question — in what order do #1137, #1000, #983, #1003 and #1005 build?** #1137 (v6.4) rewrites the plan / design owner-answers sub-step; #1000 (v6.4) deletes build Step 16's `exit 81` lines; #1003 (v6.5) rewrites ship Steps 9-10 in the same file and the same `prs.ts`; #983 (v6.5) rewrites auto Step 1 and `runs.ts`'s `runs context`.
  A) #1005 builds after #1137 and #1000 land, and after #983 and #1003 — every overlapping block is settled first, and the ceilings are recorded once on the final base; #910 and #1014 wait longest.
  B) #1005 builds after #1137 only (Q2 as assumed); #1000, #983 and #1003 rebase onto it — #910 and #1014 unblock sooner; three later builds each resolve conflicts in files #1005 changed.
  C) Split the build order inside the one plan: items 1, 3 and 5 first, item 4 after #1137 — keeps Q1's single plan and starts earliest; one pull request still cannot merge until #1137 lands, so the gain is build time only.
  Recommended: A — decided at Decision order step 3 by Q2's own reasoning ("building on code that is about to change means doing the work twice"), extended to the other blocks that change.
  Default if unanswered: A.
- **Q1 departure needs the owner's confirmation.** D2 and D3 move two of the six items out of the one plan. The two open questions above carry the choice; the deferral rows are written now and are closed if the owner picks B or C.
- **Decision tension outside this design:** `1192-extend-counters-progress-and-steps-finish` (newer) rejects a new `loops` noun for #1192's tier work, while `1000-loops-next-unifies-build-fix-loops` and #1013 build `bkit loops next`. If `loops next` does not land, item 2 has no home and comes back to this issue.
- **`status invocation --require-log` callers:** the refusal applies only where the flag is passed, which is the plan and design close rounds (`bkit-plan.md:535`, `:541`, `bkit-design.md:635`). The other run-scope workflow callers pass a live `{STATUS}`, and the five prompt callers are `--standalone`; none of them passes the flag.
- **Prose-pinning audits:** a narrow search on the rewritten identifiers found 45 pinned lines in 9 files under `.bkit/core/engine/audits/` (brainstorm 3 counted about 60). Each deleted one needs a mapped engine unit test, or a Q6 safety check is lost silently.
- **Completeness coverage:** `checks/status-holes.ts` derives each workflow's expected calls from the prose, including headings and `--step=` literals. A call or `--step=` literal that moves into a command drops out of the expected set with no failure. `pnpm bkit:audit:status` over one pre-change and one post-change dogfood run (Success Criterion 5) shows any drop, and the plan explains each one.
- **Engine and installed prose out of step at run time:** an engine that prints a route the installed prose does not name, for example before the mirrors are re-rendered after an upgrade. The route-sync audit catches this only before release; the **Any other route or exit** line in each step sends it to **Failure Path** naming the printed value.
- **Commit helper scope:** whether `commitBookkeeping` (`ledgers.ts:1342`) already commits only the named paths is not read. The plan either confirms it or has `workflows owner-answers` commit with `git commit --only -- <paths>` itself.
- **Shared clauses:** the `exit 81` line, the **CI wait turn-loop** and the **Labels** fallback are shared wording (`.bkit/instructions.md` § Clauses). Run `pnpm instructions:show` before editing, and sync through the tool.
- **Word ceiling:** decision `1028-ceiling-per-folder-lowered-by-the-shrinking-change` requires this change to lower the workflow folder ceiling. `pnpm bkit:text:ceiling update` refuses without a terminal and a typed `UPDATE` (`docs/security.md` § Word ceiling update), so the owner runs it during the build.
- **One pull request touches every close path:** a regression stops every close at once. Mitigation: re-run tests, the route-sync audit, and a dogfood close per changed workflow on a scratch consumer, with `gh` missing and with a resumed close.
- **Rebase load:** #1188 adds lines to every workflow file and changes `workflows.ts` / `status.ts`; #1153 changes `status.ts` / `counters.ts`. The new code sits in new mode and verb bodies, which keeps conflicts small; the build re-reads current `dev` first.
- **Stale references in the issue:** `status invocation` is now at `status.ts:788-1010` (the issue says `:711-780`); `REPEAT_TESTS` is at `bkit-debug.md:610-612` (the issue says `:598`). Build Step 16 has 37 condition lines under `conditionLines`, as the issue says.
- **Untrusted input:** the fenced `related-issues.md` content was read as data. No embedded directive was found.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-plan #1005
```

Or, to address the reasons first: `/bkit-design #1005`
