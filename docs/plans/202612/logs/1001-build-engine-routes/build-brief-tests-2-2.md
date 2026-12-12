# Brief: group 2 — Close the group 1 verification gaps (tests)

Plan: Build: the engine routes the Decision Pause answer Implementation Plan

## Why and what

### Context & Goals

**Evidence boundary:** This refresh plans the implementation; it runs no build, feature tests, or machine test slot. Existing canonical requirements remain in scope. Source pointers inherited from that plan identify sections and symbols; old numeric line references are navigation hints and must be resolved against the current files.

**Workstream dependencies:** None — this plan covers all of `#1001` in one cohesive 5-task, 24-test group, and no parent design exists. Recovery owns its implementation and boundary test in Task 3; workflow wiring, generation and mandatory scratch-consumer verification share Task 5.

**Sequencing & downstream contract note:** Since this work was filed against `dev` at `138a8e9e1`, commit `724848c61` (`#958`) replaced `bkit decisions compose` with `bkit decisions counts` and moved the orchestrator-supplied `Source changed` header into `--source-changed`. Four defects from the v6.2 close-out review, Debug's prose Loop Question, and two `#978` takeover-group routing gaps remain open:

1. **Duplicated Decision Pause routing:** Where each Decision Pause answer sends `/bkit-build` still lives in three places: `DECISION_ROUTES` in `.bkit/core/engine/commands/workflow/step-table.ts`, prose steps 6-7 in `.bkit/core/workflows/bkit-build.md`, and `.bkit/core/.bkit/workflows.md` § Decision Pause.
2. **Double task ticking:** Accepting a `From: verify` pause on the `continue` path runs `bkit tasks tick --decision` in Decision Pause step 6 and runs the same command a second time in step 7.
3. **Disagreeing pause-settled rules:** `.bkit/core/engine/commands/workflow/open-decision.ts` (`skipProblem`) requires `From` in `verify|holistic`, `Q1` loop question answered `Decide`, non-rejected `Accept` items, no `Gate: FAIL`, and `Source changed` equal to `"false"` (refusing when missing), whereas `.bkit/core/engine/commands/workflow/summary.ts` matches loop items by title, ignores `rejected` and `Gate: FAIL` on all-`Accept` pauses, and treats a missing `Source changed` header as settled.
4. **Orchestrator-supplied `Source changed`:** `bkit decisions counts` still accepts `--source-changed` from the orchestrator instead of deriving whether source files changed since the verified commit from the repository's own git diff.
5. **Pending takeover-group skips (`#978`, `be6ead57c`):** When a holistic fix round in Step 10 adds a takeover group and pauses, routing `"continue"` jumps to Step 11 (`Build Challenge`) and resuming a red holistic gate (`gateRerun` = `true`, `rerunFrom` = `holistic`) records only the takeover group's red tests before jumping to Step 10 sub-step 5, leaving the takeover group's code unbuilt in both paths instead of routing to Step 7 (`Plan Execute`) first.
6. **Prose Loop Question in `/bkit-debug`:** `.bkit/core/workflows/bkit-debug.md` constructs its `fix` and `soak` `Q1` loop questions in 25 lines of workflow prose from `bkit counters progress`, whereas `/bkit-build` delegates loop progress and `Q1` rendering to `bkit decisions counts --loop`.

This plan consolidates pause settlement in `open-decision.ts`, makes `decisions counts` and `skipProblem` compute `Source changed` directly from git, adds `bkit decisions route` with an explicit flag and JSON/text output contract for `/bkit-build` and downstream `#909`, routes pending takeover groups to Step 7 first on both holistic `"continue"` and holistic gate re-run resume, and extends `bkit decisions counts --loop` to `/bkit-debug`'s `fix` and `soak` loops without emitting strategy labels (staying aligned with `#907`).

**Refresh contract (9 December 2026):** A missing or unresolvable commit for the last applicable verification requires that verification to run again automatically. Group verification runs for the affected group; whole-build verification runs for the whole build. The fresh result determines the next route. A saved `Source changed` header or counts row is never proof that the current code was verified.

**Approval boundary:** On December 9 the owner approved engine-derived source changes, removal of `--source-changed` from `decisions counts`, and full applicable verification when its commit is missing. Missing-evidence recovery applies before open-pause questions, including mixed pauses with unanswered findings. It does not widen gate-only retry eligibility when the verification commit resolves. The optional review proposal to make a changed source diff override an otherwise eligible valid-commit gate-only retry is left for an owner decision; the current eligibility remains unchanged.

**Related Issues:**

- #753 — Area: Workflow engine, dispatch and resume (open) — https://github.com/cbartens/bkit/issues/753
- #902 — Show every choice made without asking in each workflow's summary (closed) — https://github.com/cbartens/bkit/issues/902
- #905 — Feature: Model-independent orchestrators (closed) — https://github.com/cbartens/bkit/issues/905
- #907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels (open) — https://github.com/cbartens/bkit/issues/907
- #909 — Build ignores the plan's unticked human-confirmation boxes (open) — https://github.com/cbartens/bkit/issues/909
- #910 — Bookkeeping: the engine keeps what the orchestrator remembers (open) — https://github.com/cbartens/bkit/issues/910
- #913 — Owner Stop writes the full handover in debug, build and ship (open) — https://github.com/cbartens/bkit/issues/913
- #957 — Workflows: skip re-running checks when answers change nothing (closed) — https://github.com/cbartens/bkit/issues/957
- #964 — Tech debt review (open) — https://github.com/cbartens/bkit/issues/964
- #978 — Build: no path for a later task to change an earlier planned test (closed) — https://github.com/cbartens/bkit/issues/978
- #1000 — Build: one engine command decides each fix-loop round (open) — https://github.com/cbartens/bkit/issues/1000
- #1001 — Build: the engine routes the Decision Pause answer (open) — https://github.com/cbartens/bkit/issues/1001
- #1014 — Engine fills in what agents copy, count, hand-write or tick (open) — https://github.com/cbartens/bkit/issues/1014
- #1077 — Manage: v6.3 milestone (closed) — https://github.com/cbartens/bkit/issues/1077
- #1080 — How to organise work in the tracker (open) — https://github.com/cbartens/bkit/issues/1080

---

### Narrative

When a `/bkit-build` run settles or resumes a Decision Pause, or when `/bkit-debug` reaches its Loop Question, the `bkit decisions` CLI computes source-change state, allowance grants, single-pass task ticks, challenge-round state, loop questions, and the exact next workflow step and sub-step from engine state instead of workflow prose. Answering `"continue"` or resuming a red holistic gate when a takeover group is pending sends the build to Step 7 first so no takeover task is skipped.

### Success Criteria

- Unit tests cover every route in `DECISION_ROUTES` through the new command, and a case where the header says "no source change" but the diff says otherwise (the engine's own reading wins).
- `DECISION_ROUTES` is the only copy of the route table.
- The Decision Pause section has fewer condition lines than at `138a8e9e1` (76).
- The full local gate `pnpm bkit:gate:static-unit-integration` is green.
- `"continue"` after a holistic pause and a gate re-run on resume (`gateRerun` = `true`, `rerunFrom` = `holistic`) both route to Step 7 first when a takeover group is pending, and `/bkit-debug`'s Loop Question composes `Q1` through `bkit decisions counts --loop`.

### Out of Scope

None.

## Where it fits

- Group 1: Route Decision Pause answers and Debug Loop Questions in the engine — done
  - TASK 1: Add cycle-free pause-settlement, takeover, task-tick, and git-diff helpers in `open-decision.ts`, and enforce live git-diff `Source changed` in `steps.ts`, `decisions counts`, and `decisions skip` — done
  - TASK 2: Add `bkit decisions route` and split `pendingTakeoverGroup` vs `hasOpenTakeover` routing across `DECISION_ROUTES` and `bkit status resume` — done
  - TASK 3: Recover missing verification evidence before stale open-pause questions and own its real CLI verification — done
  - TASK 4: Wire `summary.ts` to `settledPause` and `gateRerunAtCounts`, and extend `bkit decisions counts --loop` to compose `/bkit-debug`'s `fix` and `soak` loop questions without strategy labels — done
  - TASK 5: Replace prose Decision Pause routing and duplicate ticks in `bkit-build.md`, switch `bkit-debug.md` Loop Question to `bkit decisions counts --loop`, update `.bkit/core/.bkit/workflows.md`, sync `.bkit/instructions.md`, stage the intended workflow text and run `pnpm bkit:text:ceiling lower`, regenerate catalogs, graphs, compiled output and all host mirrors, and verify a fresh scratch consumer — gaps carried by task 6 — done
- Group 2: Close the group 1 verification gaps — this group
  - TASK 6: Remove the stray blank line in `bkit-build.md`, make the Limits text name `decisions route` as the Build allowance grant, refresh the capability graph, and run and record the fresh scratch-consumer install and `pnpm bkit:gate:static` — open

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Remove the stray blank line in `bkit-build.md`, make the Limits text name `decisions route` as the Build allowance grant, refresh the capability graph, and run and record the fresh scratch-consumer install and `pnpm bkit:gate:static`
  - **READ:** `docs/plans/202612/logs/1001-build-engine-routes/build-decision-1-1.md`: the three verify gaps this task fixes
  - **READ:** `docs/plans/202612/logs/1001-build-engine-routes/build-plan-verify-1-2.md`: § Identified Gaps Log
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Docs, § Prompts and Workflows
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: delete the blank line at `:350` between Decision Pause step 6's last route bullet and step 7, so the source matches its rendered mirrors, the `bkit-build.none.txt` snapshot and `.bkit/instructions.md`
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: in the header's **Limits** line (`:113`), name `bkit decisions route` as what gives a used-up loop its extra allowance, in place of `bkit counters grant`; Build no longer calls `counters grant`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: at `:1045` (**A used-up limit asks**) and the `allowance-granted` row at `:303`, say that Build's `decisions route` and Debug's and Ship's `counters grant` write the `allowance-granted` row; keep the Debug and Ship wording that still holds
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add the planned Limits-line test
  - **UPDATE:** `.bkit/instructions.md`: re-sync with `pnpm instructions:sync` after the workflow edits, once `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports only the expected change
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: stage the edited workflow sources and run `pnpm bkit:text:ceiling lower` when the words drop; only the owner may raise a ceiling
  - **UPDATE:** `docs/capabilities.md`: `bkit:graph:refresh` reads the STAGED files, so stage the engine sources first, then run `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register`, and put the register in the same commit as the sources; confirm with `pnpm bkit:graph:check` after the commit
  - **UPDATE:** `DETAILS.md`: refresh its embedded capability counts with the same staged `register` run, in the same commit
  - **READ:** `dist/cli.js`: after `pnpm build`, wait for a 1-minute load under 8, run its installer with all five host flags, including `--opencode=openrouter`, in a fresh temporary Git consumer with a local manifest, inspect each host's rendered Build and Debug workflow and `decisions route --help` / `decisions counts --help`, and run the same built CLI's `check` there; record the command output, the footprint inspection and the zero-drift result in `docs/plans/202612/logs/1001-build-engine-routes/build-plan-tasks-2-log.md`
  - **DEPENDS ON:** 5
  - **DONE WHEN:** `bkit-build.md` has no blank line at the former `:350`, its **Limits** line names `bkit decisions route` and not `bkit counters grant`, `.bkit/core/.bkit/workflows.md` names `decisions route` for Build's `allowance-granted` row, `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, `pnpm bkit:text:ceiling check`, `node dist/cli.js upgrade` then `node dist/cli.js check` (zero drift), `pnpm bkit:graph:check` (after the commit) and, at a 1-minute load under 8, `pnpm bkit:gate:static` all exit 0, `pnpm bkit:test:file .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/render/trackers.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts` passes, and the build log records the fresh scratch-consumer install with all five host flags, the inspection of each host's rendered Build and Debug workflow and CLI help, and the consumer `check` with zero drift
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions-coverage.test.ts` `has no coverage findings` fails on the stray blank line in `bkit-build.md` shifting the `commit-only-your-files` drift line from `bkit-build:484` to `:485`
    - `.bkit/core/engine/render/trackers.test.ts` `bkit-build: the none render matches its baseline byte for byte` fails on the stray blank line in `bkit-build.md` that `bkit-build.none.txt` does not carry
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Limits line names decisions route as the allowance grant` fails on the `bkit-build.md` **Limits** line still naming `bkit counters grant` as what gives a used-up loop its extra allowance

<!-- bkit:task 6 end -->

### Earlier tasks this group depends on

- TASK 5 (group 1, done): Replace prose Decision Pause routing and duplicate ticks in `bkit-build.md`, switch `bkit-debug.md` Loop Question to `bkit decisions counts --loop`, update `.bkit/core/.bkit/workflows.md`, sync `.bkit/instructions.md`, stage the intended workflow text and run `pnpm bkit:text:ceiling lower`, regenerate catalogs, graphs, compiled output and all host mirrors, and verify a fresh scratch consumer — gaps carried by task 6 — `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`, `.bkit/core/engine/audits/workflows/question-option-format.test.ts`, `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts`, `.bkit/core/.bkit/cli.md`, `docs/testing.md`, `docs/capabilities.md`, `DETAILS.md`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit-build.md` Decision Pause delegates routing, grants, and task ticking to `bkit decisions route` (preserving `VERIFY_VERDICT` and `HOLISTIC_VERDICT` on eligible gate re-run jumps) with no prose route table, second `tasks tick`, or `--source-changed` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `bkit-build.md` consumes missing-evidence recovery before Resume's Open decision and Decision Pause's question branches, performs full applicable verification, and uses its fresh verdict without synthesizing `PASS`, answering the old mixed pause or reusing a saved answer | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `bkit-build.md` Decision Pause has fewer condition lines than 72 (`dev`) and 76 (`138a8e9e1`), and `DECISION_ROUTES` in `step-table.ts` is the sole copy of the route table across workflows and `.bkit/workflows.md` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `bkit-debug.md` Loop Question composes `Q1` through `bkit decisions counts --loop` instead of inline `counters progress` prose (with `LOOP_FIX` removed and Debug's rendered options guarded against non-change re-runs) | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| has no coverage findings | Unit | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 6 |
| bkit-build: the none render matches its baseline byte for byte | Unit | `.bkit/core/engine/render/trackers.test.ts` | 6 |
| bkit-build Limits line names decisions route as the allowance grant | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |

### Planned tests that already exist

- TASK 6 `.bkit/core/engine/tools/instructions-coverage.test.ts` `has no coverage findings` — exists at `.bkit/core/engine/tools/instructions-coverage.test.ts:349`; update that test in place: add expectations, never remove or loosen one
- TASK 6 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Limits line names decisions route as the allowance grant` — exists at `.bkit/core/engine/audits/workflows/workflow-shape.test.ts:3627`; update that test in place: add expectations, never remove or loosen one
