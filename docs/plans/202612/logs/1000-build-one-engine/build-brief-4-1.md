# Brief: group 4 — Repair routing, align audits and validate the complete build

Plan: Build: one engine command decides each fix-loop round Implementation Plan

## Why and what

### Context

**[Q75 amendment](https://github.com/cbartens/bkit/issues/1000#issuecomment-7972061942) — review pending.** This replaces Q70’s test-only scope. At `c3d8ba93d`, Group 3 verified its tasks but exhausted 2/2 rounds with zero grants. The gate reported 57 failures across 30 distinct cases in four files, zero also failing on the base. Keep Decision 4’s Stop, handover and `manual-finish-1.md`. This proposal authorizes no implementation, replay, gate, allowance or test change. Existing verdicts and confirmations describe earlier work.

**Order for clearing the Group 3 stop**

1. Review this plan. Separately obtain owner approval for **Unstick by hand** before Step 8 re-entry. Bound that approval to the blocking subset of Task 15 below, its failing examples, required synchronized outputs and targeted verification. This does not start Group 4.
2. Preserve the raw Group 3 gate log and map its 30 distinct failures to Task 15’s four audit files. First restore the missing Limits grant and Step 4 reset. For each remaining failure, distinguish a genuine defect from an obsolete audit. Repair only the routing, comparison, repeat-input or trend behavior needed to clear these cases, with a failing example before each engine edit. Update only obsolete assertions among the 30 while retaining every name, permission and behavior. Leave independent improvements to Group 4. Stop for review if a locked case, wider scope or a weaker check would be needed.
3. Under that separate approval, verify the four affected files and any changed router cases. Save before/after evidence and outstanding checks in a new manual report, `docs/plans/202612/logs/1000-build-one-engine/manual-finish-2.md`. Before each fix, record in that report the failing output of each Task 15 `TEST FIRST` test the repair turns green, and commit the report before the fix. Preserve `manual-finish-1.md`, all prior reds, Decision 4 and the handover. The manual repair itself grants no exception, and makes no manual status changes, task or gate ticks, allowance or gate replay. A targeted pass cannot clear the gate.
4. Return to the recorded Step 8 pause. Only a separate direct owner decision there can authorize the engine’s gate-first retry. Keep 2/2 and zero grants until the engine records an authorized decision. If the gate remains red, follow its actual route within the existing limits. Never enter Group 4 on a failed gate.
5. After the gate passes and the engine opens Group 4, reconcile the manual diff against Task 15. Run its normal test-first checks, including the separate verify and holistic replay, then Task 16’s complete validation. Preserve all four resume cases, no-strategy output and the debug boundary. Keep passing controls unchanged and never undo work to manufacture a red. Task 15's `TEST EXCEPTION` covers the seven `TEST FIRST` tests the manual repair turns green before Group 4 starts. A planned test with no proven red does not stop the build mid-run: it becomes one owner question at the end of the build. The exception means that question is not asked for these seven tests, because `manual-finish-2.md` records each one's failing output before its fix.

**Plan caps (`bkit.workflows.plan.tasks`):** 5 tasks and 25 `TEST FIRST` tests per group; 10 tests across 3 test files per task. The amended plan has four groups and 17 tasks.

**Word budget.** Keep `scripts/gate/bkit-text-ceiling.json` unchanged at 57,422 workflow words, down 1,090 from 58,512. Preserve its reason and all other limits. Measure before and after on staged canonical sources with `pnpm bkit:text:ceiling check`. Stop for owner direction if the check or mandatory lowering would require a ceiling edit. Real word growth goes to the owner, who raises the ceiling with `pnpm bkit:text:ceiling update`. Historical figures and edit directions below confer no authority.

**Workstream dependencies.** No parent design. Group 4 depends on the unresolved Group 3 gate.

**Reconciliation against live `dev` (`13c03b95f` / `8de1c7fac`), `#907` compatibility (`Q1=A`), and downstream `#1013`:**

- **Exhausted limits (`#1180`):** Live `bkit-build.md` deleted `LIMIT_ASK` and routes every exhausted `verify`, `holistic`, and `tests` limit to **Decision Pause** (where `bkit decisions apply --by=headless --point=...` takes `Decide` or `Stop` → step 7 handover when `ask` is `false` or headless). `bkit loops next` follows this contract: exhausted limits always return `next: pause` (never an unattended `Failure Path` or `maxExceeded` flag), while `next: failure` handles unexpected or unrecognized check verdicts.
- **Decision routing, step numbers, and resume contracts (`#1001`, `#1155`, `#1216`, `#1230`, `#1231`):**
  - `LOOPS` in `.bkit/core/engine/commands/workflow/loops.ts` already carries `workflow: "build" | "debug"`, all five loops (`verify`, `holistic`, `tests`, `fix`, `soak`), and `buildLoops()`. Moving pure loop metadata into a zero-command-import leaf `.bkit/core/engine/commands/workflow/loop-defs.ts` preserves all five loops and keeps build-only routing fields optional so debug loops stay untouched; `bkit loops next --workflow=build` rejects `fix` and `soak` with exit 2.
  - `SOURCE_PATHS`, `checkoutOf`, `resolveGroupStartSha`, `runPlanPath`, `decisionHeader`, and `gateRerunAtCounts` live in `open-decision.ts` (`decisions route` and `status resume` continue to own `settledPause` and `loopAutoStopped`). `loops.ts` imports those helpers directly, exports `limitOf` from `counters.ts`, recognizes both post-`Gate rerun` paths matching `summary.ts` (`gateRerunPause`: resumed `decisions route --rerun` `by: "rerun"` rows and in-session `route: "retry"` `gateRerunAtCounts` pauses), uses `resolveGroupStartSha` when deriving `groupBase` for `gateCommand` (`#1230`), counts edits to the run's plan file (`runPlanPath`) alongside `SOURCE_PATHS` on post-fix verify/holistic progress checks (`#1216`), and treats `build-decision` `route: fix` after `build-run-tests` as a Step 14 resume (`#1155`).
  - Moving `build-plan-gaps-remediate-holistic` to Step 9 in `WORKFLOW_STEPS.build` also updates `decisions route` in `decisions.ts` (dropping its hardcoded `subStep = 8` for `build-plan-gaps-remediate-holistic` while keeping `gateRerun` `subStep = 7` / `4`), derives `pauseStep` from `WORKFLOW_STEPS.build` so parallel step-number work stays aligned, and removes dead `VERIFY_VERDICT = PASS` / `HOLISTIC_VERDICT = PASS` overrides from **Decision Pause** step 6.
  - All nine repeated `- **If** exit 81 → end turn, re-run this block.` lines in `bkit-build.md` (Steps 7, 8, 9, 10, 12, 15, and 16, including `#1225`'s four `tests red` / `tests green` sites) are deleted so header `**Commands:**` (`:36`) is the single home in `bkit-build.md`, while `.bkit/core/.bkit/workflows.md` keeps the machine 1-minute load-limit explanation without repeating the workflow re-run prose.
- **Landing-order compatibility (`Q1=A`) on current dev:** `repeatTests` in `ledgers/status.ts` replaces the retired `repeatStrategy` helper. Use the existing no-strategy workflow and helper directly; add no `status route --require=strategy` reads or strategy fields. Continue to tolerate historical strategy properties in stored rows. Downstream `#1013` owns debug routing.
- **Authoring discipline:** All edits to `.bkit/core/workflows/bkit-build.md` and `.bkit/core/.bkit/workflows.md` enforce `.bkit/core/.bkit/authoring.md` (§ Which Sections Apply): plain, complete sentences without telegraphic fragments, one instruction per bullet (no `;` chaining), conditions on their own lines (no conditions, routes, or second instructions inside `()`), single-home rules routed through `.bkit/instructions.md` § Clauses where shared by 2+ shipped files, and zero unnecessary prose or duplicated templates.

**Related Issues:**

- #753 — Area: Development coordination (open) — https://github.com/cbartens/bkit/issues/753
- #905 — Feature: Model-independent orchestrators (closed) — https://github.com/cbartens/bkit/issues/905
- #907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels (open) — https://github.com/cbartens/bkit/issues/907
- #910 — Bookkeeping: the engine keeps what the orchestrator remembers (open) — https://github.com/cbartens/bkit/issues/910
- #964 — Review: tech debt findings and consolidation work (open) — https://github.com/cbartens/bkit/issues/964
- #1000 — Build: one engine command decides each fix-loop round (open) — https://github.com/cbartens/bkit/issues/1000
- #1001 — Build: the engine routes the Decision Pause answer (closed) — https://github.com/cbartens/bkit/issues/1001
- #1013 — Tests in workflows: engine reads the verdict and routes the round (open) — https://github.com/cbartens/bkit/issues/1013
- #1067 — Engine writes the fix strategy and checks that code steps changed code (open) — https://github.com/cbartens/bkit/issues/1067
- #1080 — How to organise work in the tracker (open) — https://github.com/cbartens/bkit/issues/1080
- #1155 — Ask owner before changing CI and sensitive project files (closed) — https://github.com/cbartens/bkit/issues/1155
- #1180 — One decision order for all agents, Project Goals break ties (closed) — https://github.com/cbartens/bkit/issues/1180
- #1216 — Count plan-only verify/holistic fixes as progress and fold verify task ticking into steps finish (closed) — https://github.com/cbartens/bkit/issues/1216
- #1225 — Enforce machine 1-minute load limit in bkit test commands and pre-push (closed) — https://github.com/cbartens/bkit/issues/1225

---

### Narrative

A check of the v6.2 close-out (2026-11-17) counted the `**If**` / `**Else if**` / `**Else**` lines in `bkit-build.md`: 278 at v6.1.1, 321 at the review commit `716f8f762`, 342 on `dev` at `138a8e9e1`. Commit `f5aa56aad` alone added 13. Each of those 13 reads a value the engine (the `bkit` command line tool the workflow calls) had already worked out, and decides on it a second time in prose.

The build has three fix loops (a fix loop: run a check, and when it fails, have an agent fix the code and run the check again): the task-group loop (Step 8), the whole-feature loop (Step 10) and the test loop (Steps 9 and 12). The engine already describes all three in one table, `LOOPS` in `.bkit/core/engine/commands/workflow/loops.ts`. The workflow file still writes each loop out by hand. Step 10 grew from 16 to 27 condition lines and is now a third hand-written copy of the same loop (finding G4 in [Review since v6.1.1: tech debt findings and consolidation work](https://github.com/cbartens/bkit/issues/964)).

### Success Criteria

#### Q75 repair criteria

- Limits explicitly names `bkit decisions route` as the sole allowance grant. Step 4 clears `PAUSE_LOOP` before plan review, so numbering starts at Q1 without loop count flags. Preserve the existing Limits assertion verbatim.
- A completed matching repair outranks an older gate rerun. Its progress and error rules below apply to both loops and both answer paths. A later check starts a new round.
- Only `tests` pauses early on a `stuck` or `worse` trend. Keep the frozen maxima, grant accounting, exhausted pauses, fixability and gate rules. Steps 9 and 13 receive the exact nonempty `Repeat tests:` line once, including after resume.
- Keep both locked contracts below. Verify every failure in the four audit files against actual behavior before updating obsolete expectations. Preserve permissions and gate eligibility in both remediation branches.

- Unit tests cover every `next` value for each of the three loops, including a resume at each sub-step.
- The four added resume cases each have their own test, using real local Git and persisted decision/status files at the boundary:
  - `decisions route` recovers a `From: verify|holistic` pause with an unresolvable verification commit and no `Fix now` / `Try again` answer, with or without a folded `Source changed` header; it prints `recovery: true` and writes neither an allowance row nor a task tick (`1001-build-engine-routes-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1316-60e22347`, Task 3).
  - `status resume` prints `gateRerun: false` and `rerunFrom: null` whenever `verificationRecovery` is non-null and preserves today's values otherwise (`1001-build-engine-routes-challenge-low-bkit-core-engine-commands-workflow-status-ts-977-461d23d3`, Task 2).
  - An interruption between `decisions route --rerun` and `steps finish`, with only the `rerun` answer since the last `decision-counts` row and no naming `build-decision` row, resumes directly into the gate re-run. `status resume` prints `gateRerun: true` using pre-answer state from `gateRerunAtCounts`, and Gate rerun step 1 describes this path without claiming the pause stays `OPEN` (`1001-build-engine-routes-challenge-low-bkit-core-workflows-bkit-build-md-75-347c4673`, Tasks 2 and 4).
  - `supersededPause` supersedes a holistic pause only for a higher `Holistic attempt`, and a pause without an attempt header survives verification rows in its creation second so `openDecision` finds it on resume (`1001-build-engine-routes-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-898-7baf98a1`, Task 3).
- No step in `bkit-build.md` reads back or re-decides a value `loops next` printed.
- Steps 8, 9 and 10 each have fewer condition lines than at `138a8e9e1` (26, 19 and 27).
- The full local gate `pnpm bkit:gate:static-unit-integration` is green.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Deleting `Strategy`, `nextStrategy`, `lastStrategy`, `finalSpent`, the stale strategy comment in `.bkit/core/engine/ledgers/status.ts`, and the `STANDARD → PIVOT → FINAL` ladder prose in `.bkit/core/.bkit/workflows.md` | `Exempt` — `bkit loops next` already emits zero strategy fields, and removing strategy plumbing across `status.ts`, `counters.ts`, `decisions.ts`, `steps.ts`, `issues.ts`, `run-facts.ts`, five workflows, and twelve prompts is an independent multi-file cycle with its own approved plan | `#907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels` (`docs/plans/202612/907-fix-loops-drop-plan.md`) |
| Moving `build-run-tests` verdict derivation into `bkit steps finish`, switching `loopProgress` from failure counts to failing-test name sets, and replacing `/bkit-debug` Step 3's hand-matched route table | `Exempt` — `#1000` unifies `/bkit-build`'s three fix loops on `bkit loops next` without changing test-verdict ingestion or `/bkit-debug` routing, which is tracked as a separate downstream multi-workflow cycle blocked by `#1000` | `#1013 — Tests in workflows: engine reads the verdict and routes the round` (https://github.com/cbartens/bkit/issues/1013) |
| Removing per-step `exit 81` repetition from `.bkit/core/workflows/bkit-debug.md` or `.bkit/core/workflows/bkit-ship.md` | `Exempt` — `#1000` scopes single-home `exit 81` deduplication to `bkit-build.md` and `.bkit/core/.bkit/workflows.md`; deduplicating debug and ship workflows is outside `#1000`'s build-workflow scope (`docs/deferrals.jsonl` key `1000-exit-81-dedup-outside-build-scope`) | `#964 — Review: tech debt findings and consolidation work` (https://github.com/cbartens/bkit/issues/964) |

## Where it fits

- Group 1: Build `bkit loops next`, align mid-loop resume and `decisions route`, and unify `bkit-build.md` fix loops — done
  - TASK 1: Extract zero-cycle `loop-defs.ts`, implement `bkit loops next` for check and post-fix rounds across `verify`, `holistic`, and `tests`, and register `loopsCommand` in `COMMANDS` — gaps carried by TASK 6, TASK 7 — done
  - TASK 2: Pin and implement mid-loop resume, sensitive-file `route: fix` Step 14 resume, post-`Gate rerun` recovery, and strategy-free output in `bkit loops next` — gaps carried by TASK 8 — done
  - TASK 3: Align `step-table.ts`, `decisions.ts` (`decisions route`), `open-decision.ts`, and `workflows.ts` with Step 9 holistic remediation and holistic `gateRerun` resume — gaps carried by TASK 9 — done
  - TASK 4: Unify `bkit-build.md` Steps 8, 9, 10, 12, 13, and 14 on `bkit loops next`, delete Step 10 sub-steps 8-11, resume read-backs, dead `Gate rerun` overrides, and all nine per-step `exit 81` lines, sync `.bkit/instructions.md` and `scripts/gate/bkit-text-ceiling.json`, and update workflow audit tests — gaps carried by TASK 10, TASK 11, TASK 12, TASK 13, TASK 14, TASK 15 — done
  - TASK 5: Update `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, and `docs/testing.md`, rebuild `dist/`, refresh `docs/capabilities.md`, `DETAILS.md`, and render snapshots, and re-render all host mirrors — gaps carried by TASK 16 — done
- Group 2: Repair command fixtures — done
  - TASK 6: Distinguish an empty fix from a source edit — done
  - TASK 7: Verify invalid input through the dispatcher — done
  - TASK 8: Exercise gate reruns with one engine-owned question — done
  - TASK 9: Start reruns with an unanswered question — done
  - TASK 17: Persist valid gate-only pauses at both allowance boundaries — done
- Group 3: Verify workflow contracts and restore the instruction catalog — done
  - TASK 10: Separate eligibility from routing decisions — done
  - TASK 11: Locate the first step at its actual heading depth — done
  - TASK 12: Validate executable gate commands and their labels separately — done
  - TASK 13: Keep the question-reset instruction in one place — done
  - TASK 14: Preserve retired strategy history — done
- Group 4: Repair routing, align audits and validate the complete build — this group
  - TASK 15: Repair round routing, align existing audits and replay both branches — open
  - TASK 16: Verify the complete change and refresh the documentation — open

## The work

<!-- bkit:task 15 start -->

- [ ] **TASK 15:** Repair round routing, align existing audits and replay both branches
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-plan-verify-1-2.md`: gap 10 and the evidence for decision Q11
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/manual-finish-1.md`: reconcile the 30 distinct failures against the repaired behavior. Keep all names and behavioral coverage. Stop on a remaining product defect or protected change.
  - **READ:** `.bkit/core/engine/commands/workflow/step-base.ts`: preceding-step resolution and fallback behavior
  - **READ:** `tests/fixtures/loop-router.ts`: persist real commits and chronological rows for both rerun paths
  - **UPDATE:** `.bkit/core/engine/commands/workflow/loops.ts`: implement Q75 repair criteria and post-fix rules. Preserve executable metadata, dispatch diagnostics, earlier recovery cases and test limits.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/loops.test.ts`: add the cases below without editing locked cases
  - **READ:** `.bkit/authoring.md`: apply all applicable sections and Before You Save. Run `pnpm instructions:show --file bkit-build.md` first.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: repair Limits and Step 4. Keep Step 9 gate labels conditional, repeat input exact and resume reads separate from routing.
  - **UPDATE:** `.bkit/instructions.md`: synchronize only affected catalog entries with `pnpm instructions:sync` as needed
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: Check both Step 12 route-arm evidence and recorded calls outside numbered steps. Preserve the separate two-branch Step 9 replay. Preserve gate eligibility, grants, pause clearing, interruption recovery, on-disk handoff, permissions and status evidence. Check Step 4 pause clearing and the Limits contract against actual behavior. Keep all recorded tests locked outside the tests step.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: retain the existing grant case, add the caller checks and review 17 cases for step numbers, limits, reruns, recovery, progress and repeat inputs. Retain the Limits assertion unchanged.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: review 10 cases for gate command scope, labels, bases, pass history, helper retries, exit 81 and close recovery. Keep all nine sites and both green checks.
  - **READ:** `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`: verify the corresponding Task 4 contract and retain all existing behavioral coverage
  - **UPDATE:** `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`: prove that plan execution and both shared remediation branches retain earlier owner approval after a later decision. Assert the common read and both branch inputs separately.
  - **DEPENDS ON:** 10, 11, 12, 13, 14
  - **DONE WHEN:** The affected workflow audits and both replay branches pass without weakening checks, changing unrelated prose or adding strategy reads. Both loops ignore stale reruns after a matching fix. A prior repair cannot override a newer check. Test both answer paths, intermediate source and plan commits, no work, missing and zero Fixed, failed comparisons, empty and repeated names, both ask modes and exact allowance boundaries. Preserve all twelve Task 17 outcomes. Limits names the sole grant, Step 4 clears stale state, only red commands reach both repair branches, and Step 14 resumes at a fresh Step 12. Keep helper identity, sensitive approval reads, condition budgets and all interruption safeguards.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `latest matching repair supersedes a gate rerun in both build loops` fails on a stale rerun overriding the later repair for either answer path, or a foreign group or attempt deciding this round
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `post-fix progress includes intermediate commits since the preceding step` fails on lost source or plan work before the repair parent, unrelated logs counting as work, or Fixed 0 continuing
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `post-fix comparison errors survive an empty diff and Fixed 0` fails on a missing baseline or failed source or plan comparison being reported as no change or success
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `only tests pause early on stuck or worse progress` fails on an early trend pause in verify or holistic, or a missed tests pause under either ask setting
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `repeatLine preserves the Repeat tests prefix and ordered names across resume` fails on a changed prefix, missing names, or a nonempty line without repeats
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Limits line names decisions route as the allowance grant` fails on a missing grant command or a direct counter grant (existing test, unchanged: the `it("bkit-build Limits line names decisions route as the allowance grant")` case in `workflow-shape.test.ts`)
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan review clears a stale loop before entering Decision Pause` fails on Step 4 inheriting a previous loop, question offset or loop flags
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `gate metadata reaches remediation only for failed gates and Step 14 returns to fresh tests` fails on a passed or skipped command reaching a helper, a missing red command or a stale test result routing after repair
    - `.bkit/core/engine/checks/status-holes.test.ts` `holistic Step 9 replay accounts for both remediation branches` fails on missing or unexpected evidence for valid verify and holistic routes
  - **TEST EXCEPTION:**
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `latest matching repair supersedes a gate rerun in both build loops` — the Q78 manual repair turns it green before Group 4 starts; its failing output is recorded in `manual-finish-2.md`, committed before its fix (owner, 2026-12-24)
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `post-fix progress includes intermediate commits since the preceding step` — the Q78 manual repair turns it green before Group 4 starts; its failing output is recorded in `manual-finish-2.md`, committed before its fix (owner, 2026-12-24)
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `post-fix comparison errors survive an empty diff and Fixed 0` — the Q78 manual repair turns it green before Group 4 starts; its failing output is recorded in `manual-finish-2.md`, committed before its fix (owner, 2026-12-24)
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `only tests pause early on stuck or worse progress` — the Q78 manual repair turns it green before Group 4 starts; its failing output is recorded in `manual-finish-2.md`, committed before its fix (owner, 2026-12-24)
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `repeatLine preserves the Repeat tests prefix and ordered names across resume` — the Q78 manual repair turns it green before Group 4 starts; its failing output is recorded in `manual-finish-2.md`, committed before its fix (owner, 2026-12-24)
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Limits line names decisions route as the allowance grant` — an existing, unchanged test; the Q78 manual repair restores the Limits grant it checks before Group 4 starts, and its failing output is recorded in `manual-finish-2.md`, committed before the fix (owner, 2026-12-24)
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan review clears a stale loop before entering Decision Pause` — the Q78 manual repair pins the Step 4 reset and turns it green before Group 4 starts; its failing output is recorded in `manual-finish-2.md`, committed before its fix (owner, 2026-12-24)

<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** Verify the complete change and refresh the documentation
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-plan-verify-1-2.md`: gap 11 and the evidence for decision Q12
  - **UPDATE:** `docs/testing.md`: Finish Task 5’s catalog, documentation and generated-output checks using the worktree build. Keep full logs, distinguish failures of this change from unattributed tracker, clock and pack failures, and close the four deferred cases only with passing evidence.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: document the Q75 caller trace, progress errors, scope, grants and resume boundaries
  - **READ:** `.bkit/core/.bkit/cli.md`: verify `bkit loops next --file="{STATUS}" --workflow=build --loop={LOOP}` with `--group={GROUP}` only for verify and `--outbox="{OUTBOX}" --bkit="{BKIT}"` for verify and holistic. Keep the flag surface unchanged. Confirm `bkit decisions route` remains the grant command.
  - **READ:** `.bkit/version`: after approval, use only the feature build and `node dist/cli.js`. First merge local `dev` with `bkit branches sync --merge`, then run the upgrade migration (`node dist/cli.js upgrade`), which carries the `bkit.workflows.tasks` → `bkit.workflows.plan.tasks` rename. Then run Task 5’s sync and build checks and `pnpm bkit:generate`, which regenerates the Build copies and their hashes after the merge. Review `dist/commands/workflow/loops.js`, `.bkit/{cli,workflows}.md`, `.agents/{skills,plugins/bkit/skills}/bkit-build/SKILL.md`, `.{claude,cursor,opencode}/commands/bkit-build.md`, `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` and matching managed SHA-256 hashes in `.bkit/version`. Verify the capability outputs in Task 5, zero drift on a second sync, unchanged unrelated hashes and Context’s word budget. Never hand-edit generated copies.
  - **DEPENDS ON:** 5, 15
  - **DONE WHEN:** Task 5’s named checks, full required gate, generated outputs and zero-drift checks pass. Record measured savings and outstanding failures accurately.
  - **TEST FIRST:** n/a — documentation, generated outputs and final validation of the preceding tests

<!-- bkit:task 16 end -->

### Earlier tasks this group depends on

- TASK 5 (group 1, done): Update `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, and `docs/testing.md`, rebuild `dist/`, refresh `docs/capabilities.md`, `DETAILS.md`, and render snapshots, and re-render all host mirrors — gaps carried by TASK 16 — `docs/deferrals.jsonl`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `docs/testing.md`, `.bkit/instructions.md`, `docs/capabilities.md`, `DETAILS.md`
- TASK 10 (group 3, done): Separate eligibility from routing decisions — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`
- TASK 11 (group 3, done): Locate the first step at its actual heading depth — `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`
- TASK 12 (group 3, done): Validate executable gate commands and their labels separately — `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`
- TASK 13 (group 3, done): Keep the question-reset instruction in one place — `.bkit/instructions.md`
- TASK 14 (group 3, done): Preserve retired strategy history — `.bkit/instructions.md`

Reuse Inventory rows left out: 3; Architecture entries left out: 5 — read them in docs/plans/202612/1000-build-one-engine-plan.md § Reuse Inventory and § Architecture & Component Changes.
