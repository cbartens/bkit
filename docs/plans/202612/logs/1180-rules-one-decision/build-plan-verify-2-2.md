Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 9, 10
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-2-1.md` (CONCERNS, 9 gaps, Tasks: 7) and `build-plan-gaps-remediate-2-1-log.md` (9 fixed, Gap 8 BLOCKED). All 9 attempt-1 gaps are closed in the current tree; see Notes.
- Group 1's `build-decision-1-1.md` (owner answered B on 2026-12-10) is context for the ceiling.

## Notes

- Tests run in this worktree, all green: `question-option-format.test.ts`, `counter-prose-audit.test.ts`, `ship-invariants.test.ts`, `agent-wording.test.ts`, `owner-wait-rows.test.ts`, `workflow-shape.test.ts`, `decisions.test.ts` (7 files, 788 of 788 passed); `ship-verdict.integration.test.ts`, `counters.test.ts`, `instructions.test.ts` (3 files, 235 of 235 passed). `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports nothing, exit 0. `pnpm bkit:text:ceiling check` exit 0: prompts 83455, workflows 56696, both equal to their ceilings. Not run: `pnpm build`, `bkit check` and `bkit upgrade` (Task 12, group 3).
- Attempt-1 gaps: Gap 1/10 closed (`decisions counts --loop` recommends Decide, or Stop with no own items, at a used-up limit when the frozen or configured `ask` is false or the run is headless; `decisions.test.ts` covers both sides). Gap 2 closed (Decision Pause step 8 records the `owner-pause` wait only when `PAUSE_ASK` = true). Gaps 3-7 closed (mirrors re-rendered, register entries added, no `picking the stronger side` / `on merit` left in `.bkit/core`, `.bkit/shared` or `.bkit/templates` outside the test's own regex; corroborated by a hit on `by \`Decision order\``). Gap 9 closed (workflows at its ceiling).
- Prompts ceiling (attempt-1 Gap 8): the remediation agent logged it BLOCKED, and commit `ac90638a4` raised `scripts/gate/bkit-text-ceiling.json` prompts from 83348 to 83455 with the reason "1180 group 2: design and plan prompts name the deciding Decision order step and goal (107 words the planned tests check)". `raise` runs only at a terminal with a typed confirmation (`scripts/gate/bkit-text-ceiling.mjs:470`), so this is taken as the owner's raise; no group-2 decision file records it.
- Existing-test edits in `decisions.test.ts` ("recommends Try again when the last round made progress" now passes `--max=3`; "--loop on an unknown trend" moved from `unknownTrend(2, 2)` to `(1, 3)`) keep their expectations and move their inputs below the limit, because the used-up case now recommends Decide when `ask` is false; two new tests cover the used-up case. Not loosening.
- Test-first audit `build-tests-green-2-2.md`: Enforced true, Verdict PASS, Gaps 0; no `Taken over`, `Unproven`, `Updated tests` or `Already landed` section.
- TASK 9 satisfied: three brainstorm prompts lead with a recommendation naming its `Decision order` step and goal (ideate-1 and -3 read `related-decisions.md`); design-generate step 7 resolves conflicts by `Decision order`, names the step (goal at step 6) and sends a pick against a goal, and an assumed-answer override, to `Risks & Open Questions`; design-review-1 "Prior art never decides against a goal"; design-update's `on merit` lines are replaced.
- TASK 10 satisfied: plan-generate alternatives name step and goal, a choice against a goal stays open, and ledger appends pass `--step` (`--goal` at step 6), flags confirmed in `node dist/cli.js ledgers append --help` and in the invocation-agreement exemption at `.bkit/core/engine/commands/lib.ts:970`; plan-review-1 reads `related-decisions.md`, an unnamed departure is `CRITICAL`, and owner, architecture or technology departures need an open question; plan-update and the plan template follow.
- TASKS 6, 7 and 8 meet their `DONE WHEN` tests but each leaves a contradiction or edge case logged below, so they stay off the `Tasks` line. Task 7 was judged satisfied in attempt 1; the stale debug and ship § Limits lines were missed then.
- Observations, not logged: (a) on an unattended used-up verify limit, items recommended `Fix now` run another fix round, `counters grant` grants nothing with `ask` false, and the next round reaches the pause again; I did not trace whether that repeats without bound. It should be weighed when the Task 6 Limits line is rewritten. (b) Decision Pause step 8 builds `build-handover.md` from "step 4's message, word for word", which is never shown on the unattended Stop route. (c) In ideate-3 "framed by failure mode, not by happy-path shape, and `related-decisions.md`" reads awkwardly.
- Documentation Updates rows owned by this group: `.bkit/instructions.md` done (sync check clean); `.bkit/core/.bkit/workflows.md` done for Tasks 6-8 (`related-decisions.md` indexed at the Brainstorm, Generate Design and Review Plan rows); `.bkit/core/.bkit/prompts.md` design-update row done; `.bkit/core/docs/templates/bkit-plan.md` done.

## Identified Gaps Log

Gap count: 3
TASK 6: `.bkit/core/workflows/bkit-build.md:117` § Limits still says "`ask` = false, or headless → a used-up limit goes to the **Failure Path**", while Task 6 now routes every used-up verify, holistic and tests limit to the **Decision Pause** whatever `ask` says (Group Loop at bkit-build.md:876-887, Step 10 at :1039-1047, Step 12 at :1202-1204; `decisions counts --loop` recommends Decide/Stop there) and `.bkit/core/.bkit/workflows.md:1046` says a used-up limit with `ask` false takes its recommendation. The file now gives an agent two opposite routes for the same case. Rewrite the Limits sentence to the new route (used-up limit with `ask` false or headless → Decision Pause, which takes the recommendation; a recommended Stop hands over resumably), word-neutral because workflows sits exactly at its 56696 ceiling — Fixable: true
TASK 7: `.bkit/core/workflows/bkit-debug.md:96` § Limits ("Soak attempts used up ... `ask` = false, or headless → **Failure Path**") and `.bkit/core/workflows/bkit-ship.md:82` § Limits ("Merge attempts used up ... `ask` = false, or headless → **Failure Path**") contradict Task 7's own routes: debug Step 3 (bkit-debug.md:486) sends a used-up soak limit to the **Loop Question**, whose step 2 takes `A) Stop`, records it with `--step` and hands over (step 5); ship sends every used-up merge route to the **Merge Question**, whose step 1 (`MERGE_ASK` = false) records `--point=ship.merge --step=3` and stops with the handover. Rewrite both Limits sentences to those routes, word-neutral (workflows at its ceiling) — Fixable: true
TASK 8: `.bkit/core/workflows/bkit-plan.md` Step 5 sub-step 1 — the decisions save shows only `ledgers query --ledger=decisions --status=ACTIVE --limit=500 > related-decisions.md`, then says "Follow `nextCursor` until it is null". In this repo the first page is always incomplete (`ledgers query --ledger=decisions --status=ACTIVE` reports `total: 893`, `nextCursor` set at `--limit=500`), and following the cursor with the shown `>` redirect replaces the file with the last page, so plan-review-1 can read a partial decision set without anyone saying so. Use the same route as the knowledge save directly above it and as `bkit-design.md` Step 4 sub-step 2 ("re-run with `--limit` set to `total`"), so the file holds every active row — Fixable: true
