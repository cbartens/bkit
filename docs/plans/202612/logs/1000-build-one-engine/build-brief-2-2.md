# Brief: group 2 — Repair command fixtures

Plan: Build: one engine command decides each fix-loop round Implementation Plan

## Why and what

### Context

**Build 2 revision (2026-12-21):** The three newer issue comments carry the ledger additions into scope and refine the four resume cases in the issue description. This revision includes all four, with a separate test for each. The 2026-12-16 confirmations cover the prior revision only; fresh owner review of the revised acceptance contract and the current ceiling proposal is required before implementation. `Q1=A`, zero strategy output, and the debug boundary remain unchanged.

**Plan caps (`bkit.workflows.tasks`):** 5 tasks and 25 `TEST FIRST` tests per group; 10 tests across 3 test files per task. This revision uses one group, five tasks and 25 tests.

**Current ceiling proposal [check this first]:** `scripts/gate/bkit-text-ceiling.json` currently sets `workflows.ceiling` to `58512`, with reason `#1238 task 21 quotes the design spike evidence file (+5 words)`. The historical sensitive-file approval below names `56717` and is retained verbatim as evidence, not extended to this proposal. After exact owner approval, measure the workflow word total before the in-scope edits as `W0` and after all workflow/source/mirror synchronization as `W1` using `pnpm bkit:text:ceiling check`. Require `W1 < W0` and `W1 < 58512`; set only `workflows.ceiling` to exactly `W1`, report the actual ceiling reduction `58512 - W1` and text reduction `W0 - W1`, and preserve the current reason and both other ceilings. No post-edit total or approval is claimed now. Block the protected edit until the owner approves this exact replacement rule.

**Workstream dependencies:** None — this plan covers all of `#1000` in one task group, and no parent design exists.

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

### Sensitive-file changes

**Sensitive-file changes:**
- `scripts/gate/bkit-text-ceiling.json`: edit directly via the file edit tool (without running `git add`) to lower `workflows.ceiling` from `56717` to the exact reduced on-disk workflow word count reported by `pnpm bkit:text:ceiling check` after deleting duplicated fix-loop prose in `.bkit/core/workflows/bkit-build.md` (preserving `workflows.reason` unchanged and never raising either ceiling).

## Where it fits

- Group 1: Build `bkit loops next`, align mid-loop resume and `decisions route`, and unify `bkit-build.md` fix loops — done
  - TASK 1: Extract zero-cycle `loop-defs.ts`, implement `bkit loops next` for check and post-fix rounds across `verify`, `holistic`, and `tests`, and register `loopsCommand` in `COMMANDS` — gaps carried by TASK 6, TASK 7 — done
  - TASK 2: Pin and implement mid-loop resume, sensitive-file `route: fix` Step 14 resume, post-`Gate rerun` recovery, and strategy-free output in `bkit loops next` — gaps carried by TASK 8 — done
  - TASK 3: Align `step-table.ts`, `decisions.ts` (`decisions route`), `open-decision.ts`, and `workflows.ts` with Step 9 holistic remediation and holistic `gateRerun` resume — gaps carried by TASK 9 — done
  - TASK 4: Unify `bkit-build.md` Steps 8, 9, 10, 12, 13, and 14 on `bkit loops next`, delete Step 10 sub-steps 8-11, resume read-backs, dead `Gate rerun` overrides, and all nine per-step `exit 81` lines, sync `.bkit/instructions.md` and `scripts/gate/bkit-text-ceiling.json`, and update workflow audit tests — gaps carried by TASK 10, TASK 11, TASK 12, TASK 13, TASK 14, TASK 15 — done
  - TASK 5: Update `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, and `docs/testing.md`, rebuild `dist/`, refresh `docs/capabilities.md`, `DETAILS.md`, and render snapshots, and re-render all host mirrors — gaps carried by TASK 16 — done
- Group 2: Repair command fixtures — this group
  - TASK 6: Distinguish an empty fix from a source edit — done
  - TASK 7: Verify invalid input through the dispatcher — done
  - TASK 8: Exercise gate reruns with one engine-owned question — open
  - TASK 9: Start reruns with an unanswered question — done
  - TASK 17: Persist valid gate-only pauses at both allowance boundaries — open
- Group 3: Verify workflow contracts and restore the instruction catalog — next
  - TASK 10: Separate eligibility from routing decisions — open
  - TASK 11: Locate the first step at its actual heading depth — open
  - TASK 12: Validate executable gate commands and their labels separately — open
  - TASK 13: Keep the question-reset instruction in one place — open
  - TASK 14: Preserve retired strategy history — open
- Group 4: Align existing audits and validate the complete build — later
  - TASK 15: Align existing audits with engine-owned routing — open
  - TASK 16: Verify the complete change and refresh the documentation — open

## The work

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Exercise gate reruns with one engine-owned question
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-plan-verify-1-2.md`: gap 3 and the evidence for decision Q4
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-tests-green-1-2.md`: preserve the original failure and record the new test-first result separately
  - **UPDATE:** `.bkit/core/engine/commands/workflow/loops.test.ts`: Remove the authored duplicate Q1. Keep the engine-owned question, persisted counts, both answer paths, both loops and green and red gate outcomes at each allowance boundary.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** The named test passes with every listed expectation and the original behavior intact.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance` fails on a green rerun pausing or a red rerun ignoring the round allowance — TASK 2’s test, taken over to repair the fixture or assertion boundary

<!-- bkit:task 8 end -->

<!-- bkit:task 17 start -->

- [ ] **TASK 17:** Persist valid gate-only pauses at both allowance boundaries
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-plan-gaps-remediate-2-1-log.md`: retain the original and takeover failures and distinguish the predicted holistic mismatch
  - **READ:** `.bkit/core/engine/commands/workflow/open-decision.test.ts`: gate-only counts at lines 321–329
  - **UPDATE:** `.bkit/core/engine/commands/workflow/loops.test.ts`: In the named case only, persist Source changed and Gate exclusively in counts with Try again and Stop. Use one completed holistic repair before verification attempt 2 and align both gate rows with their verification attempt. Keep product and helpers unchanged.
  - **DEPENDS ON:** 8
  - **DONE WHEN:** All twelve combinations of verify or holistic, owner or rerun, and PASS/1 → continue, FAIL/2 → fix or FAIL/1 → pause pass with valid persisted data.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance` fails on a green rerun pausing or a red rerun ignoring its allowance — TASK 8’s test, taken over to repair only its persisted fixture

<!-- bkit:task 17 end -->

### Earlier tasks this group depends on

- TASK 2 (group 1, done): Pin and implement mid-loop resume, sensitive-file `route: fix` Step 14 resume, post-`Gate rerun` recovery, and strategy-free output in `bkit loops next` — gaps carried by TASK 8 — `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/status.test.ts`, `.bkit/core/engine/commands/workflow/loops.ts`, `.bkit/core/engine/commands/workflow/loops.test.ts`

### Architecture entries

#### [MODIFY] `.bkit/core/engine/commands/conventions.test.ts`, `.bkit/core/engine/commands/workflow/loops.test.ts`, `.bkit/core/engine/commands/workflow/step-table.test.ts`, `.bkit/core/engine/commands/workflow/decisions.test.ts`, `.bkit/core/engine/commands/workflow/open-decision.test.ts`, `.bkit/core/engine/commands/workflow/workflows.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`, `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`, `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`, `.bkit/core/engine/checks/status-holes.test.ts`

- **Existence Check:** all eleven test files exist.
- Replace `commands/workflow/loops.ts` with `commands/workflow/loop-defs.ts` in `HELPER_SOURCES` (`conventions.test.ts:178`).
- Add unit, dual-path post-`Gate rerun`, mid-loop resume, and sensitive-file `route: fix` tests in `loops.test.ts` (including asserting `pauseStep` against `WORKFLOW_STEPS.build` and covering post-fix `git diff` failure throwing `CommandError`), `step-table.test.ts` (updating `:439-454, 487-499` from `number: 10` to `number: 9` and adding multi-group `runProgress` / `#1231` / `openTakeover` assertions), `decisions.test.ts` (updating `:4551, 4788-4789` to `number: 9, subStep: 1`), `open-decision.test.ts` (`holisticAttempt`), and `workflows.test.ts:695-710` (strict `.toEqual` on `r.json.openDecision` adding `holisticAttempt: null`).
- Update `sensitive-files.test.ts` (`:224-234` and `:281-296`) for unified Step 9 (`plan-tasks` + shared Step 9 `gaps-remediate`, updating `:287` from `toBeGreaterThanOrEqual(3)` to `toBeGreaterThanOrEqual(2)` or verifying all `Read:` lines inside Step 9's single `Invoke` block so both verify and holistic passes carry `prior build-decision-{RUN}-*.md holding owner sensitive-file Fix now`).
- Update `status-holes.test.ts:1549-1573` (`reports an untaken route arm as unexercised`, switching from Step 12's removed branched `counters route` to another real branched call in `bkit-build.md` such as Step 8's branched `tests plan-check` / `tests run` or Step 5's branched `steps finish`) and add a holistic Step 9 branch regression check (focused on `evidenceHoles: []` and `unexpected: []`, since Step 8 sub-step 6's `→ sub-step 9` jump tags Step 8's `bkit loops next` as `branch: true` in `status-holes.ts:264, 666-677`, keeping replay `CLEAN`).
- Update `workflow-shape.test.ts` (Step 10/Step 9 `sharedStepNumbers` at `:1259-1264`, Decision Pause step 6 `gateRerun` at `:730-744` AND `:3769-3785` updating title and regex assertions to remove deleted `VERIFY_VERDICT = PASS` / `HOLISTIC_VERDICT = PASS` overrides while keeping `decisions route` delegation and `Step 8 sub-step 7` / `Step 10 sub-step 4` jump checks, `status route --require=strategy` at `:1843-1869`, Step 8/9/10/12 shape assertions at `:1388-1508`, `fix loops ask only when the last round made no progress` at `:2999-3008`, `rendered build planned-test lock` at `:3248-3263` updating `toHaveLength(4)` → `3`, `build gaps-fix source checks` at `:3391-3558` preserving `verifyTickCommittedAtBoundary` while verifying `bkit loops next` replaces hand-written `branches scan-diff`, plus the three new `#1000` tests), `local-gate-audit.test.ts` (`:297, 397-487, 622-744`), and `counter-prose-audit.test.ts` (`:240-257, 402-468, 801-821, 876-890`).
