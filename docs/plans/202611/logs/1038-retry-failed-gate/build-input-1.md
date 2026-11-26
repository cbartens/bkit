## Session Prompt — this run's, newer than everything below

bkit-build #1038 publish=false

## Issue description — oldest

### Narrative

A build pauses for the owner (the Decision Pause) when a gate stays red. A gate is the test run a fix loop checks against: the group gate in the task-group loop, the holistic gate (the whole-change gate) in the whole-feature loop. When the only question is "try another round?", the owner can answer `Try again`. Today that answer can never re-run the gate. It only starts another fix round. When the failures need no code change, that round changes nothing, and the build comes back to the same pause with the same red result.

How the loop closes today, for the holistic gate (line numbers are `.bkit/core/workflows/bkit-build.md` on `dev`):

- `Try again` sets `DECISION_ROUTE` = `retry` (Decision Pause step 6, line 295). Step 7 sends it to Step 10 sub-step 9, the fix round (line 356). The group gate's answer goes to Step 9 (line 355).
- The fix agent runs the gate itself, as the step `build-holistic-gate-fix`. Its result is a `test-run` row only. Nothing in the workflow reads it.
- Sub-step 12 runs `branches scan-diff --base=HEAD~1 --code` (line 1046). A round that changed no source file exits 1 and goes back to the Decision Pause (lines 1050-1053), with `GATE_VERDICT` still FAIL from sub-step 5. Step 9 sub-step 5 does the same for the group gate (lines 931-940).
- The new decision file is composed from the same red gate log, `{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log` (line 184). Its progress lines count only `build-holistic-gate` rows (`LOOPS.holistic.gate` in `.bkit/core/engine/commands/workflow/loops.ts`, line 40), never the fix round's run. So the question and its recommendation come back unchanged.

The only way out is `Stop`. Stop leaves the decision file `Status: OPEN` (step 8 runs before step 6 writes any answer). A later `/bkit-build` resume then reads `gateRerun: true` from `bkit status resume` (`gateRerun()` in `.bkit/core/engine/commands/workflow/open-decision.ts`, lines 134-147) and takes the Resume contract's **Gate rerun** route (lines 68-76). That route jumps to the gate sub-step and runs the gate again.

Two builds hit this on 2026-11-17, while four builds ran in parallel on one machine:

- **Build 1028.** The holistic gate (attempt 1 of run 3) failed 6 tests, all in `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts`, each stopped near its 10 s limit. The base check found 0 of the 6 red on the base commit. The fix round changed no code, and its own gate run passed with 0 failures (`status.jsonl` line 243). The pause recommended `Try again`, and the orchestrator took it (`build-decision-3-1.md`). A second fix round changed no code, and its gate run passed again (line 264). The next file, `build-decision-3-2.md`, was the same as the first apart from its attempt line: the same 6 failures and the same recommendation, `Try again — the failures come from this branch, so a round can fix them`. The orchestrator answered `Stop`.
- **Build 1030.** The holistic gate (attempt 2) failed 6 tests: four in `husky-pre-push.integration.test.ts` (the child process returned no exit status) and two in `.bkit/core/engine/commands/workflow/workflows.test.ts` (`git push ... did not finish within 29695 ms`). The fix round changed no code, and its gate run passed (line 82). The pause recommended `Stop`, and the orchestrator answered `Try again` (`build-decision-1-1.md`). The next fix round changed no code. It wrote no gate run of its own, and the pause came back unchanged (`build-decision-1-2.md`). The orchestrator answered `Stop`. The resume then took the Gate rerun route (the second `build-decision` row has `route: holistic`).

The machine load of about 15 is recorded only in the orchestrator's own answer text in those decision files. No log measured it.

Once done, a `Try again` on a pause that asks only about a red verify or holistic gate re-runs that gate first, in the same session. It takes the same route the resume's Gate rerun takes. A gate that is still red goes on to the fix round, as today. A gate that passes moves the build on. The engine decides which pauses qualify, with the `gateRerun()` rule it already uses for the resume. The workflow does not restate that rule.

### Success Criteria

- `bkit decisions compose` prints `gateRerun` and `rerunFrom`. They come from `gateRerun()` in `open-decision.ts`, applied to the file it just wrote. For the same file they match what `bkit status resume` prints.
- On a pause where `gateRerun` is true, the `Try again` option says the gate runs again first, and that a fix round runs only if the gate is still red.
- A base check with verdict `none` no longer makes the recommendation say `so a round can fix them`, and a first round no longer makes it say `the last round made progress`.
- In `bkit-build.md`, a `Try again` answer on a pause whose `RERUN_FROM` is `verify` or `holistic` runs § Pending takeovers, then routes as **Gate rerun** step 5 does: Step 8 sub-step 8, or Step 10 sub-step 5.
- Any other `Try again` still routes to Step 9, Step 10 sub-step 9 or Step 13, as today.
- Decision Pause step 6 is unchanged: a `Try again` still gives the loop its allowance (`counters grant`) and records `route=retry`.
- No test is weakened, skipped or given a longer timeout.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Build 1028: holistic gate red with no gaps, the fix round changed no code and its own gate run passed, owner answers `Try again` | Step 10 sub-step 5 re-runs the gate. `--since-pass-of` measures from the fix round's passing run, so only files changed since then are tested. PASS goes to Step 11. |
| Gate-only pause, failure really comes from the branch, `Try again` | The re-run is red, so sub-step 7 goes to sub-step 8, then a fix round within the granted allowance. This costs one more gate run than today. |
| Pause with gap items beside the loop question (`Try again` / `Decide`) | `gateRerun` is false, so `RERUN_FROM` is null. `Try again` starts a fix round, as today. |
| Tests loop pause (`From: tests`) | Unchanged: `Try again` goes to Step 13. Step 14 always ends by re-running Step 12, so this loop already runs its tests again. |
| Headless, `Try again` recommended | `decisions apply --by=headless` takes it, and the gate re-runs. `counters grant` gives nothing with `ask` = false, so a red re-run at the used-up limit goes to the **Failure Path**. |
| Owner answers `Stop` | Unchanged: handover, lock released, the resume takes the Gate rerun route. |
| Run interrupted after the `build-decision` row (`route: retry`) and before the gate's row | The resume reads `retry` and goes to the fix round (`DECISION_ROUTES` in `step-table.ts`, lines 233-240). That round changes no code, so the next pause is gate-only again, and `Try again` re-runs the gate there. One extra round, no lost work. |
| Resume into a pause that reaches Decision Pause step 3 (Open decision, `gateRerun` false) | Step 2 did not run in this session, so `RERUN_FROM` is not held and counts as null. `Try again` starts a fix round, as today. Only pauses that are not gate-only reach step 3. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| compose prints gateRerun true and rerunFrom for a pause that only asks about a red gate | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| compose prints gateRerun false when an item stands beside the loop question | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| compose words Try again as a gate re-run on a gate-only pause | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| the Decision Pause holds rerunFrom from decisions compose | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |
| a Try again on a gate-only verify or holistic pause takes the Gate rerun route before the fix-round routes | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |
| compose does not promise a fix when no failing test fails on the base | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| compose does not claim progress on a first round | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Try again re-runs a red gate first

<!-- bkit:task 1 start -->
- [ ] **TASK 1:** `decisions compose` says whether the pause only asks about a red gate
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: in the `compose` verb's `run` (lines 388-519), after the file is written, call `gateRerun()` from `./open-decision.js` (already imported from, lines 34-41) on the written text and the header it wrote. Add `gateRerun` and `rerunFrom` to the `ctx.emit` at lines 513-517 and to `output` (lines 383-387). When the result is true, the loop question's `Try again` effect reads `the gate runs again first; a fix round runs only if it is still red`, in place of the `FIXED_EFFECTS` text at line 180.
  - **READ:** `gateRerun()` and `undecidedBesidesLoop()` in `.bkit/core/engine/commands/workflow/open-decision.ts` (lines 115-147). This is the one rule; no change there.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: three cases inside `describe("bkit decisions compose")` (line 94)
  - **DONE WHEN:** `pnpm vitest run .bkit/core/engine/commands/workflow/decisions.test.ts` passes, and `pnpm build && git add dist/` has run
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `compose prints gateRerun true and rerunFrom for a pause that only asks about a red gate` fails on the output having no `gateRerun` field, for `--loop=holistic --header=Gate=FAIL --header=From=holistic` with no items
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `compose prints gateRerun false when an item stands beside the loop question` fails on the output having no `gateRerun` field, for the same flags with one fixable gap item
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `compose words Try again as a gate re-run on a gate-only pause` fails on the `A) Try again` line reading `one more fix round runs`
<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->
- [ ] **TASK 2:** The Decision Pause sends a gate-only `Try again` to the Gate rerun route
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md` Decision Pause step 2, after the `decisions compose` block (lines 200-204): one line, `Hold rerunFrom as RERUN_FROM. It is null unless the pause asks only whether to try a red gate again.` (with the identifiers in code spans)
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md` Decision Pause step 7 (lines 353-363): a new rule right after the `fix` rule (line 354): `**If** DECISION_ROUTE = retry **and** RERUN_FROM = verify or holistic → run § Pending takeovers, then route as the **Gate rerun** step 5 does.` (with the identifiers in code spans). The three `retry` rules below it (lines 355-357) stay.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: two cases next to `build re-runs a red gate pause instead of asking it` (line 279)
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `pnpm vitest run .bkit/core/engine/audits/workflows/workflow-shape.test.ts` passes, and `pnpm tsx .bkit/core/engine/cli.ts upgrade` has re-rendered the host mirrors of `bkit-build.md`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the Decision Pause holds rerunFrom from decisions compose` fails on the Decision Pause section having no ``Hold `rerunFrom` as `RERUN_FROM` `` line
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a Try again on a gate-only verify or holistic pause takes the Gate rerun route before the fix-round routes` fails on step 7 having no `RERUN_FROM` rule ahead of the `retry` **and** `From: verify` → Step 9 rule
<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Say in the docs that a gate-only `Try again` re-runs the gate first
  - **UPDATE:** `.bkit/core/.bkit/workflows.md` § Decision Pause: the `Try again` bullet (line 1003) and the `Then` bullet's route list (line 1005). A pause that asks only about a red verify or holistic gate (`decisions compose` prints `gateRerun` = true) re-runs that gate first, as the resume's Gate rerun does, and goes to the fix round only when the gate is still red.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** both bullets match the new route, and `pnpm tsx .bkit/core/engine/cli.ts upgrade` has re-rendered `.bkit/workflows.md`
  - **TEST FIRST:** n/a — docs only
<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->
- [ ] **TASK 4:** The pause's recommendation says what the base check measured
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: the `none` branch (line 465) says that none of the `{failing}` failing tests fail on `dev`, and that the failures come from this branch or from this run (a timeout, for example). It no longer says `so a round can fix them`. The `trendReason` (lines 442-444) reads `the last round made progress` only when `p.trend` shows progress; on `first-round` it says there is no earlier round to compare with.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: two cases inside `describe("bkit decisions compose")` (line 94), and any existing case that pins the two old sentences
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `pnpm vitest run .bkit/core/engine/commands/workflow/decisions.test.ts` passes, and `pnpm build && git add dist/` has run
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `compose does not promise a fix when no failing test fails on the base` fails on the recommendation reading `so a round can fix them` for a base check with verdict `none`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `compose does not claim progress on a first round` fails on the recommendation reading `the last round made progress` when `Trend` is `first-round`
<!-- bkit:task 4 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- A no-code fix round whose own gate run passed still stops at the pause and asks the owner once. Skipping that pause needs the engine to report the fix round's gate result, which only a `test-run` row holds today. That is the `gateVerdict` that [Build: one engine command decides each fix-loop round](https://github.com/cbartens/bkit/issues/1000) plans for `loops next`. The owner should confirm it waits for that issue.
- The recommendation sentences are wrong in both files, but they do not cause the loop. `decisions.ts` line 465 reads `tests base` verdict `none` (every failing test passes on the base commit) as `the failures come from this branch`. A test that timed out under load gives the same verdict. Lines 442-444 print `the last round made progress` when `Trend` is `first-round` (build 1028). In build 1030 the two halves contradict each other: `Stop — the failures come from this branch, so a round can fix them. another round is unlikely to close the remaining items`. Assumption by the v6.3 run's orchestrator, which the owner can overturn: TASK 4 rewords them here, because the change is two sentences in the file TASK 1 already edits.
- Assumption: `steps finish --step=build-holistic-gate --attempt-of=build-plan-verify-holistic:current` accepts a second row for the same attempt, and overwrites `build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md`. The resume's Gate rerun route already depends on this. Build 1030's resume ran it on 2026-11-17. The build should confirm it with an existing test, or add one.
- Assumption: `RERUN_FROM` = `tests` keeps the Step 13 route, because the tests loop has no no-code pause. Step 14 always ends by re-running Step 12.

Removes: the split where the resume can re-run a red gate but the same answer given in the session cannot. A gate-only `Try again` and the resume now share **Gate rerun** step 5's route and the one `gateRerun()` rule.

### Breaking Changes & Naming

`bkit decisions compose` prints two more fields, `gateRerun` and `rerunFrom`, with the same names and meaning as in `bkit status resume`. On a gate-only pause, the `Try again` option's effect text changes. `RERUN_FROM` is a new held value in `bkit-build.md`. It is not `GATE_RERUN`, which a shape test forbids. No rename.

### Out of Scope

- Making a no-code round with a passing gate run skip the pause (first open question).
- A second fix round of the same attempt overwrites the first round's log, `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`, because its attempt is `build-plan-verify-holistic:current`. Both builds lost the first round's log this way.
- Giving a gate-only `Try again` its own route value in `DECISION_ROUTES` (`step-table.ts`, lines 232-240), so that an interrupted run resumes at the gate instead of the fix round.
- Any change to the timing of `husky-pre-push.integration.test.ts` or `workflows.test.ts`.
- When [Build: one engine command decides each fix-loop round](https://github.com/cbartens/bkit/issues/1000) and [Build: the engine routes the Decision Pause answer](https://github.com/cbartens/bkit/issues/1001) rebuild this area, they keep the behaviour this issue adds and its tests: a gate-only `Try again` re-runs the gate before any fix round, and the engine's `gateRerun()` stays the only rule for "this pause only asks about a red gate".

### References

- `.bkit/core/workflows/bkit-build.md`: Resume contract, Open decision (lines 57-67) and Gate rerun (lines 68-76); Decision Pause step 2 (lines 184-204), step 4 (line 235), step 6 (lines 289-330), step 7 (lines 353-363), step 8 (line 364); Step 9 sub-step 5 (lines 931-942); Step 10 sub-steps 5 (lines 985-996), 9 (line 1020) and 12 (lines 1044-1055); § Pending takeovers (line 665)
- `.bkit/core/engine/commands/workflow/open-decision.ts` `gateRerun()` (lines 125-147)
- `.bkit/core/engine/commands/workflow/decisions.ts` `FIXED_EFFECTS` (line 176), `compose` (lines 383-519), recommendation reasons (lines 438-466)
- `.bkit/core/engine/commands/workflow/status.ts` `status resume` output (lines 846-849, 887-893)
- `.bkit/core/engine/commands/workflow/step-table.ts` `DECISION_ROUTES` (lines 217-253)
- `.bkit/core/engine/commands/workflow/loops.ts` `LOOPS` (lines 23-48)
- `.bkit/core/engine/commands/workflow/tests.ts` `--since-pass-of` (lines 2088-2091)
- `.bkit/core/.bkit/workflows.md` § Decision Pause (lines 1003 and 1005)
- Build 1028 evidence, in the `1028-gate-fails-workflow` worktree under `docs/plans/202611/logs/1028-gate-fails-workflow/`: `build-decision-3-1.md`, `build-decision-3-2.md`, `build-holistic-gate-3-1.md`, `build-plan-gaps-remediate-holistic-3-1-log.md`, `status.jsonl` lines 236-272
- Build 1030 evidence, in the `1030-later-scope-passing` worktree under `docs/plans/202611/logs/1030-later-scope-passing/`: `build-decision-1-1.md`, `build-decision-1-2.md`, `build-holistic-gate-1-2.md`, `build-plan-gaps-remediate-holistic-1-2-log.md`, `build-handover.md`, `status.jsonl` lines 75-133
- `docs/decisions.jsonl` key `891-resume-reruns-a-red-gate-pause`
- [Build: gate stuck on tests already red on dev, owner accept ignored](https://github.com/cbartens/bkit/issues/891)
- [Build: one engine command decides each fix-loop round](https://github.com/cbartens/bkit/issues/1000)
- [Build: the engine routes the Decision Pause answer](https://github.com/cbartens/bkit/issues/1001)
- [Gate fails when workflow and prompt text grows past its record](https://github.com/cbartens/bkit/issues/1028)
- [A later same-scope passing test run clears a failed diagnose step](https://github.com/cbartens/bkit/issues/1030)

## Issue comment — posted 2026-11-19T20:40:54.000Z

**The owner answered the first open question in the issue body on 2026-11-20: skipping the pause waits for the fix-loop command.**

- **Decided:** this issue builds part one only. `Try again` on a pause that only asks about a red gate takes the resume's Gate rerun route, so the gate runs again before another fix round.
- **Moved:** a fix round that changed no code and whose own gate run passed still stops at the pause and asks once. Skipping that pause needs the `gateVerdict` that [Build: one engine command decides each fix-loop round](https://github.com/cbartens/bkit/issues/1000) plans for `bkit loops next`, and is built there.
- **Not chosen:** building both parts here with a temporary reading of the gate result from a `test-run` row.
- **Orchestrator's assumption, not the owner's words:** TASK 4 rewords the two wrong recommendation sentences in `decisions.ts` as the issue body describes.

Recorded in `docs/decisions.jsonl` under the key `1038-skipping-the-pause-after-a-no-code-fix-round-waits-for-issue-1000`, on local `dev`, not pushed yet. No code landed yet.

## Issue comment — posted 2026-11-24T07:47:32.000Z

2026-11-24 · Tracker organisation

Filed [#1038 — Retry the failed gate before starting another fix round](https://github.com/cbartens/bkit/issues/1038) as a **Bug** under [#750 — Area: Design, Plan, Build, Debug and Ship](https://github.com/cbartens/bkit/issues/750) in [v6.3](https://github.com/cbartens/bkit/milestone/19).

Status: Ready · Priority: High · Size: S.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T22:40:05.000Z

2026-11-25 · Area filing review

Filed under Workflow engine, dispatch and resume [#753](https://github.com/cbartens/bkit/issues/753). The previous Area was [#750](https://github.com/cbartens/bkit/issues/750).

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- bkit-area-review-20261125-v2 -->
