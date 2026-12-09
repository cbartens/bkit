## Session Prompt — this run's, newer than everything below

Read .agents/rules.md first, then tmp/manage-1094/worker-rules.md v7. Run bkit-plan #980 publish=false for "Debug: a reproduced bug that tests do not catch ends as PASS" (https://github.com/cbartens/bkit/issues/980). The 9 December body settles scope: ordinary debug reproduction proof belongs with the no-fix/PASS corrections. The engine checks the named test at the pre-fix revision for the expected failing assertion. Keep default reproduction mode outside scope. Coordinate with the existing proof and verdict plans. Removes acceptance of unproved reproduction and false PASS. Plan only. Main checkout has an additional manager friction ledger row. Preserve it. Compare all tracked incoming lines against private consumer names and org/repo aliases. The manager prompt authorizes you to message the manager.

You are the Codex planning writer, gpt-6.2-astra medium. Return to manager chat 01a25824-4267-7262-a3a8-25729310f0ba, local host. Start from main checkout the repository root on dev at d2873c15a914975618b8a26fee74610cf269e517. Board status In progress verified by manager. Use the issue worktree made by the workflow (or existing issue worktree for repair). Merge local dev with git merge dev --no-edit there before advancing. Abort conflicts and report. Follow the current .agents/skills/bkit-plan/SKILL.md via the router. Allowed changes: assigned issue plan/design, logs, necessary workflow ledger rows only. Preserve the existing foreign edits to both provider docs in the main checkout and any other writer's changes. Check incoming artifacts for private checkout names before commit. Local step commits and normal workflow step posts are authorized. No feature implementation, no machine test slot, no GitHub workflow edits, no main, no push and no PR. Stop before Close Workflow calls bkit branches land (or any earlier remote publication), send candidate SHA and checks. On a question or stop send the precise evidence/choices to the manager and wait. Manager settings in this brief govern dispatch only. Keep those settings out of the canonical issue plan and acceptance criteria. Respect host refusals.

## Issue description — oldest

### Narrative

When `/bkit-debug [repro]` reproduces a bug (`Reproduced: YES`) and commits a reproducing test, and the very next Step 3 test run passes with no fix step having run, `/bkit-debug` currently routes `REPRODUCE_ATTEMPT` exit 1 to Step 10 (`--exceeded=step-10`) and closes with a `PASS` summary — telling the user the bug was fixed when the test failed to catch it (or the bug is intermittent) and nothing was fixed. In addition, when `/bkit-debug [repro]` reports `Reproduced: NO` on the local path, the summary prints only `- Reproduced: NO` without stating that nothing was reproduced and nothing was fixed; and when `/bkit-debug` runs without `[repro]` on a green test suite (no fix step, no reproduce step, and no selected CI run), `buildSummary` emits `PASS` recommending `/bkit-ship` even though `.bkit/core/.bkit/workflows.md` and decision `682-summaries-written-by-bkit` specify `CONCERNS`.

This change closes all three false-PASS paths per owner decisions `980-debug-reproduced-green-no-fix-fails` and `980-include-no-fix-concerns-defer-default-repro`:

1. **Reproduced YES + passing tests + no fix → `FAIL` + handover (no owner question):** `/bkit-debug` Step 3 routes `REPRODUCE_ATTEMPT` exit 1 (`--exceeded=failure-path`) straight to **Failure Path** with `--max-exceeded` so `@bkit-debug-abort-handover` writes `debug-handover.md`, and `buildSummary` in `summary.ts` also returns `Verdict: FAIL` (handover next step) as defense-in-depth if invoked on that status sequence.
2. **Reproduced NO (local path) → `CONCERNS` stating nothing was reproduced and nothing was fixed (no owner question):** `buildSummary` emits `Verdict: CONCERNS` with reason `"Reproduced: NO — nothing was reproduced and nothing was fixed"` (displayed verbatim in Step 11's final return) and next step `/bkit-debug {ref} [repro]`.
3. **No fix, no reproduce, no selected CI run → `CONCERNS` suggesting `[repro]`:** `buildSummary` emits `Verdict: CONCERNS` stating nothing was reproduced and nothing was fixed, with next step `/bkit-debug {ref} [repro]` (matching `682-summaries-written-by-bkit`). Making `[repro]` the default is explicitly deferred to a separate issue.

The owner also approved an engine check for ordinary reproduction on 9 December 2026. Keep the verdict fixes above as the first part of this issue. For the second part, verify the worker’s reproduction claim before the workflow records `Reproduced: YES`.

### Acceptance Scenario

- **WHEN** `/bkit-debug [repro]` runs Step 5 (`Reproduced: YES`), commits the test, loops to Step 3, and `debug-run-tests` passes with no `debug-failure-remediate` or `debug-failure-soak` row **→ THEN** Step 3 routes `REPRODUCE_ATTEMPT` exit 1 (`failure-path`) to **Failure Path** with `--max-exceeded` (running `@bkit-debug-abort-handover` and writing `debug-handover.md`, with no owner question in interactive or headless runs), and `buildSummary` also evaluates that status sequence as `FAIL`.
- **WHEN** `/bkit-debug [repro]` runs Step 5 on the local path and reports `Reproduced: NO` **→ THEN** Step 5 routes to Step 10, `buildSummary` produces `CONCERNS` with a reason explicitly stating nothing was reproduced and nothing was fixed and next step `/bkit-debug {ref} [repro]`, and Step 11 displays that summary verbatim in the final return without asking the owner.
- **WHEN** `/bkit-debug` runs without `[repro]` on a green local suite (no fix row, no reproduce row, and no selected CI run) **→ THEN** Step 3 routes to Step 10, and `buildSummary` produces `CONCERNS` (never `PASS`) with next step `/bkit-debug {ref} [repro]`.
- **IF** a debug run ran at least one fix step (`debug-failure-remediate` or `debug-failure-soak`) and the subsequent test run passes **→ THEN** Step 3 routes `FIX_ATTEMPT` exit 1 to Step 9 → Step 10 → Step 11 and `buildSummary` ends `PASS` recommending `/bkit-ship {ref}`, unchanged.

### Success Criteria

- Before accepting an ordinary `Reproduced: YES`, the engine runs the named regression test against the pre-fix code with the test present. The result must show the named test failed on the assertion for the reported behavior. A passing or missing test, a load error, or a failure in a different test leaves the claim unproven. Cover both confirmed and unproven results through the debug workflow.

- `bkit-debug.md` Step 3 sub-step 3 routes `REPRODUCE_ATTEMPT` exit 1 (`--exceeded=failure-path`) to **Failure Path** with `--max-exceeded` (triggering `handoverNeeded: true` and `debug-handover.md`) instead of Step 10, with no owner question in live or headless runs.
- `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts` returns `FAIL` (with handover next step) when `workflow === "debug"`, `debug-failure-reproduce` reported `Reproduced: YES`, `debug-run-tests` ended `PASS`, and no fix step ran.
- `buildSummary` returns `CONCERNS` with reason stating nothing was reproduced and nothing was fixed (and next step `/bkit-debug {ref} [repro]`) both when `Reproduced: NO` and when no fix step, no reproduce step, and no selected CI run exist.
- Debug runs where a fix step ran and tests pass still end `PASS` recommending `/bkit-ship {ref}`, and runs with a selected CI run are not misclassified as no-fix/no-repro/no-CI.
- `.bkit/core/.bkit/workflows.md`, `.bkit/instructions.md`, `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`, `dist/`, and installed mirrors (`bkit upgrade`) stay aligned with zero `bkit check` drift.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `[repro]` reports `Reproduced: YES`, tests then `PASS`, no fix step ran (interactive or headless) | Step 3 exits 1 with `failure-path` and enters **Failure Path** with `--max-exceeded` so `@bkit-debug-abort-handover` writes `debug-handover.md`; no owner question; `buildSummary` also returns `FAIL` with handover next step. |
| `[repro]` reports `Reproduced: YES`, `debug-run-tests` fails, fix step runs, re-run passes | `FIX_ATTEMPT` exit 1 prints `step-9` first; run proceeds to Step 9 → Step 10 → Step 11 and closes `PASS` recommending `/bkit-ship {ref}`. |
| `[repro]` reports `Reproduced: NO` on local path (interactive or headless) | Step 5 routes to Step 10; `buildSummary` returns `CONCERNS` with reason `"Reproduced: NO — nothing was reproduced and nothing was fixed"`, next step `/bkit-debug {ref} [repro]`, no `Or:` line; Step 11 displays it verbatim without asking the owner. |
| `[repro]` reports `Reproduced: NO` with a selected CI run | Step 5 sub-step 3 still takes **Failure Path** immediately (unchanged). |
| No `[repro]`, local tests pass on attempt 1, no fix row, no reproduce row, no selected CI run | Step 3 routes to Step 10; `buildSummary` returns `CONCERNS` stating nothing was reproduced and nothing was fixed, with next step `/bkit-debug {ref} [repro]` and no `Or:` line. |
| No fix row and no reproduce row, but an unrelated step failed (e.g., `debug-failure-diagnose` FAIL) | `verdict` remains `FAIL` and `nextStep` stays `NEXT_STEP.debug.FAIL.line` (handover) — the `[repro]` next-step override applies only when `verdict === "CONCERNS"`. |
| Debug run with a `debug-failure-reproduce` row carrying `reproduced: "YES"` or `"NO"` on the status row when the artifact file is unread | `buildSummary` checks both `row.reproduced` and `reproText` (`^Reproduced:\s*(YES\|NO)\b`), handling both sources consistently. |
| Debug run with selected CI evidence (`workflow-meta.ciSelection != null` or `debug-run-tests` row with `source: "ci"` / `scope: "ci:*"`) | Not treated as the no-fix/no-repro/no-CI local-green case. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `buildSummary` returns `FAIL` with handover next step when debug `Reproduced: YES` is followed by passing tests and no fix step | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` |
| `buildSummary` returns `CONCERNS` stating nothing was reproduced and nothing was fixed and recommending `/bkit-debug {ref} [repro]` when `Reproduced: NO` | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` |
| `buildSummary` returns `CONCERNS` recommending `/bkit-debug {ref} [repro]` when a debug run has no fix row, no reproduce row, and no selected CI run (and does not trip when selected CI is present) | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` |
| `buildSummary` keeps `PASS` recommending `/bkit-ship {ref}` when a debug fix step ran and tests pass | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` |
| `/bkit-debug` Step 3 routes `REPRODUCE_ATTEMPT` exit 1 (`--exceeded=failure-path`) to Failure Path with `--max-exceeded` instead of `step-10` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |
| Rendered `bkit-debug.none.txt` snapshot reflects Step 3 `--exceeded=failure-path` routing | Integration | `.bkit/core/engine/render/trackers.test.ts` |
| `.bkit/instructions.md` stays synced with `.bkit/core/workflows/bkit-debug.md` Step 3 routing | Unit | `.bkit/core/engine/tools/instructions.test.ts` |

### Tasks

The existing tasks cover the verdict fixes. Plan the evidence check and its handoff to the verdict step as a second group under this issue.

<!-- bkit:group 1 start -->
### TASK GROUP 1: Enforce debug no-fix/repro verdicts in summary.ts, Step 3 routing, docs and mirrors
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Enforce debug reproduced-green `FAIL`, `Reproduced: NO` message, and no-fix/no-repro/no-CI `CONCERNS` in `buildSummary`
  - **READ:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: inspect lines 507–522, 606–616, 735–747, and 979–984 for debug reproduction checks, verdict calculation, and `nextStep` override
  - **READ:** `summaryVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: confirm `input.rows` passes all active-run status rows including `workflow-meta` and `debug-run-tests`
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: when `workflow === "debug"`, detect `reproYes` / `notReproduced` from `lastOf(reproduce).row.reproduced` or `reproText`, `hasFix` from `debug-failure-remediate` / `debug-failure-soak` groups, `latestTestsPass` from the last `debug-run-tests` row, and `hasSelectedCi` from the latest `workflow-meta.ciSelection != null` or any `debug-run-tests` row with `source === "ci"` or `scope` starting with `"ci:"`; push a failure when `reproYes && !hasFix && latestTestsPass`; update `notReproduced` concern to `"Reproduced: NO — nothing was reproduced and nothing was fixed"`; push a concern stating nothing was reproduced and nothing was fixed when `!hasFix && reproduce === undefined && !hasSelectedCi`; set `nextStep` to `${withRef("/bkit-debug")} [repro]` (and suppress `step.or`) when `verdict === "CONCERNS"` and `(notReproduced || noFixNoRepro)`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: add unit tests for all four debug summary cases and update `"a missing plan file fails only the build summary"` (line 1672) so its `debug` case passes a passing fix row or asserts `verdict !== "FAIL"` without `"No plan file"`
  - **DONE WHEN:** `buildSummary` returns `FAIL` on reproduced-green/no-fix, `CONCERNS` with explicit "nothing was reproduced and nothing was fixed" text and `[repro]` next step on `Reproduced: NO` and no-fix/no-repro/no-CI runs, `PASS` after a fix, and `summary.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `debug with Reproduced YES, passing tests, and no fix step ends FAIL with handover next step` fails on returning `PASS` instead of `FAIL`
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `debug with Reproduced NO ends CONCERNS stating nothing was reproduced and nothing was fixed` fails on omitting "nothing was reproduced and nothing was fixed" from the summary reasons
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `debug with no fix, no reproduce, and no selected CI run ends CONCERNS suggesting [repro]` fails on returning `PASS` and recommending `/bkit-ship`
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `debug with a fix step and passing tests stays PASS recommending /bkit-ship` fails if the new no-fix concern trips when a fix step ran
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Route `/bkit-debug` Step 3 reproduced-but-green no-fix runs to Failure Path with handover and refresh render snapshot
  - **DEPENDS ON:** 1
  - **READ:** `🤖 Failure Path` in `.bkit/core/workflows/bkit-debug.md`: confirm `--max-exceeded` sets `handoverNeeded: true` so `@bkit-debug-abort-handover` writes `debug-handover.md`
  - **READ:** `🤖 Step 3 — Run Tests` in `.bkit/core/workflows/bkit-debug.md`: inspect lines 437–449 (`REPRODUCE_ATTEMPT` routing)
  - **READ:** `🧠 Step 5 — Failure Reproduce` in `.bkit/core/workflows/bkit-debug.md`: confirm local `REPRODUCED = NO` still routes to Step 10 and selected CI `NO` still routes to Failure Path
  - **UPDATE:** `🤖 Step 3 — Run Tests` in `.bkit/core/workflows/bkit-debug.md`: change `counters route --name=REPRODUCE_ATTEMPT ... --exceeded=step-10` to `--exceeded=failure-path`, update the route explanation, and route `exit 1` + `failure-path` to **Failure Path** passing `--max-exceeded` so the handover runs (no owner question)
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: update the Step 3 `none` render baseline to match `--exceeded=failure-path`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: assert `/bkit-debug` Step 3 routes `REPRODUCE_ATTEMPT` exit 1 (`--exceeded=failure-path`) to **Failure Path** with `--max-exceeded` rather than `step-10`
  - **DONE WHEN:** `bkit-debug.md` Step 3 routes reproduced-green no-fix runs to **Failure Path** with `--max-exceeded`, `bkit-debug.none.txt` is updated, and `workflow-shape.test.ts` and `render/trackers.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `debug Step 3 routes reproduced green tests with no fix to Failure Path instead of Step 10` fails on Step 3 passing `--exceeded=step-10` and routing exit 1 to Step 10
    - `.bkit/core/engine/render/trackers.test.ts` `bkit-debug none render baseline matches Step 3 failure-path routing` fails on stale `bkit-debug.none.txt` snapshot containing `--exceeded=step-10`
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Update `.bkit/core/.bkit/workflows.md` debug routing docs and sync `.bkit/instructions.md`
  - **DEPENDS ON:** 2
  - **READ:** `.bkit/core/.bkit/workflows.md`: inspect `### \`/bkit-debug\` — 11 steps` (lines 1081–1105) for local discovery loop, Step 3, Step 5, and Failure Path handover triggers
  - **READ:** `.bkit/instructions.md`: inspect `#### bkit-debug` (line 10756) for the Step 3 routing line
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update `Local discovery loop` (line 1081), Step 3 (line 1094), Step 5 (line 1096), and `Failure Path` (line 1104) to state that reproduced tests passing with no fix enter **Failure Path** (`FAIL` + handover, no owner question), `Reproduced: NO` ends `CONCERNS` stating nothing was reproduced and nothing was fixed, and a green no-fix/no-repro/no-CI run ends `CONCERNS` suggesting `[repro]`
  - **UPDATE:** `.bkit/instructions.md`: run `pnpm instructions:sync` so `#### bkit-debug` matches the updated Step 3 routing sentence
  - **DONE WHEN:** `workflows.md` and `.bkit/instructions.md` match the new routing and summary contract, and `instructions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `bkit-debug Step 3 routing stays synced in .bkit/instructions.md` fails on `.bkit/instructions.md` still recording `step-10` after `bkit-debug.md` changes
<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Rebuild `dist/`, re-render installed mirrors via `bkit upgrade`, and verify `bkit check`
  - **DEPENDS ON:** 1, 2, 3
  - **UPDATE:** `dist/cli.js`: rebuild compiled engine via `pnpm build`
  - **UPDATE:** `.bkit/workflows.md`: re-rendered alongside host workflow mirrors (`.claude/`, `.cursor/`, `.opencode/`, `.codex/`, `.agents/`) via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **DONE WHEN:** `pnpm build` succeeds, `pnpm tsx .bkit/core/engine/cli.ts upgrade` and `bkit check` report zero drift, and `summary.test.ts`, `workflow-shape.test.ts`, `render/trackers.test.ts`, and `instructions.test.ts` all pass
  - **TEST FIRST:** n/a — build output and rendered mirror sync
<!-- bkit:task 4 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Settled decisions (no open questions remain):**
  1. `980-debug-reproduced-green-no-fix-fails` (owner, 2026-11-17): `Reproduced: YES` + passing tests + no fix → `FAIL` (takes Failure Path and writes handover); `Reproduced: NO` → `CONCERNS` (final return states nothing was reproduced and nothing was fixed). Neither case asks the owner, so interactive and headless runs end the same way.
  2. `980-include-no-fix-concerns-defer-default-repro` (owner, 2026-12-01): include finding Q2 part 1 (`summary.ts` marks a debug run with no fix, no reproduce, and no selected CI run as `CONCERNS` suggesting `[repro]`, matching `682-summaries-written-by-bkit`); defer making `[repro]` the default to a separate issue; the direct-build decision applied to the original verdict fixes. The combined scope now goes through planning because reproduction evidence feeds the next step’s verdict.

### Breaking Changes & Naming

None — no CLI flags, status-row schemas, or public symbols are renamed or removed. Debug runs that previously emitted a false `PASS` now emit `FAIL` (reproduced-but-green no-fix) or `CONCERNS` (no-fix/no-repro/no-CI).

### Out of Scope

- Making `[repro]` the default whenever `/bkit-debug` holds an issue or failure description (Q2 part 2 of [#1012 — Project Goals audit: where bkit falls short, and what to change](https://github.com/cbartens/bkit/issues/1012); deferred to a separate issue per `980-include-no-fix-concerns-defer-default-repro`).
- How `@bkit-debug-failure-reproduce` decides whether it reproduced the bug.
- Changing routing when a fix step (`debug-failure-remediate` or `debug-failure-soak`) ran and tests pass.

### References

- [#927 — Build and debug: prove a passing planned test red on older code](https://github.com/cbartens/bkit/issues/927) owns the already-fixed case, where the test passes on current code and the worker identifies an earlier fixing commit. Reuse common evidence handling where it fits.

- Parent area: [#1082 — Area: Independent review, quality gates and regression checks](https://github.com/cbartens/bkit/issues/1082)
- Audit provenance: [#964 — Review since v6.1.1: tech debt findings and consolidation work](https://github.com/cbartens/bkit/issues/964) (finding K5); [#1012 — Project Goals audit: where bkit falls short, and what to change](https://github.com/cbartens/bkit/issues/1012) (finding Q2 part 1)
- Decisions: `docs/decisions.jsonl` keys `980-debug-reproduced-green-no-fix-fails`, `980-include-no-fix-concerns-defer-default-repro`, `682-summaries-written-by-bkit`
- `.bkit/core/workflows/bkit-debug.md` (`🤖 Failure Path` lines 106–135, `🤖 Step 3 — Run Tests` lines 437–449, `🧠 Step 5 — Failure Reproduce` lines 553–576, `🧠 Step 10 — Summary` lines 699–728)
- `.bkit/core/engine/commands/workflow/summary.ts` (`buildSummary` lines 507–984)
- `.bkit/core/engine/commands/workflow/summary.test.ts` (lines 1499–1518, 1672–1675)
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`
- `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`
- `.bkit/core/.bkit/workflows.md` § `/bkit-debug` (lines 1081–1105)
- `.bkit/instructions.md` § `bkit-debug` (line 10756)

## Issue comment — posted 2026-11-17T02:30:35.000Z

A neighbouring hole, from [#1012 — Project Goals audit: where bkit falls short, and what to change](https://github.com/cbartens/bkit/issues/1012) (finding Q2). This issue covers the path where `[repro]` was passed. The same wrong ending happens on the path where it was not, and the two are best fixed together.

**What happens.** A bug report whose test suite is green closes as a success, with nothing reproduced and nothing fixed.

- Reproduction runs only when the prompt contains the literal token `[repro]` (`status.ts:339`).
- Without it, `bkit-debug.md:436` sends a green suite straight to the summary.
- The summary engine knows no concern for "no reproduce step ran" (`summary.ts:393-397`), so the verdict is PASS and the next step printed is `/bkit-ship`.
- `.bkit/core/.bkit/workflows.md:1065` and decision `682-summaries-written-by-bkit` both say this path ends as CONCERNS. The document and the decision agree; the engine is the side that differs.
- No decision records why `[repro]` is opt-in.

All five lines were re-read in the code after the auditor reported them.

**Proposed change.**

1. In `summary.ts`, a debug run with no fix row, no reproduce row and no selected CI run gets a concern and prints `/bkit-debug {ref} [repro]`. Hours.
2. Make reproduction the default when the run holds an issue or a failure description. A day or two.

**Order.** Parked with the other test hardening ([#1025 — Build and debug: a fix cannot go green by weakening a test](https://github.com/cbartens/bkit/issues/1025)) until test running inside the workflows is settled ([#1013 — Tests in workflows: engine reads the verdict and routes the round](https://github.com/cbartens/bkit/issues/1013)).

## Issue comment — posted 2026-11-17T04:47:45.000Z

**The owner answered both open questions on 2026-11-17.**

<!-- prettier-ignore -->
| Case | How the run ends |
| --- | --- |
| The reproduce step says the bug was reproduced, the test run then passes, and no fix step ran | FAIL. The run takes the Failure Path and writes the handover. |
| The reproduce step says it could not reproduce | CONCERNS. The final return says nothing was reproduced and nothing was fixed. |

- **No owner question in either case**, so a run with nobody watching ends the same way. That answers the headless question.
- **Reason:** a test that claims to reproduce the bug and then passes means the test is wrong or the failure comes and goes, and nothing was fixed either way. Could-not-reproduce is a legitimate result, for example when the bug is already gone.
- **Not taken:** asking the owner each time, or ending both cases as CONCERNS.

Recorded in `docs/decisions.jsonl` under the key `980-debug-reproduced-green-no-fix-fails`. The row is on local `dev` and not pushed yet. No code changed.

## Issue comment — posted 2026-11-24T07:44:22.000Z

2026-11-24 · Tracker organisation

Filed [#980 — Debug: a reproduced bug that tests do not catch ends as PASS](https://github.com/cbartens/bkit/issues/980) as a **Bug** under [#750 — Area: Design, Plan, Build, Debug and Ship](https://github.com/cbartens/bkit/issues/750) in [v6.4](https://github.com/cbartens/bkit/milestone/20).

The original finding retains its audit provenance in both directions. [#964](https://github.com/cbartens/bkit/issues/964).

Former parent: [#964](https://github.com/cbartens/bkit/issues/964).

Status: Backlog · Priority: High · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T22:39:19.000Z

2026-11-25 · Area filing review

Filed under Independent review, quality gates and regression checks [#1082](https://github.com/cbartens/bkit/issues/1082). The previous Area was [#750](https://github.com/cbartens/bkit/issues/750).

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- bkit-area-review-20261125-v2 -->

## Issue comment — posted 2026-11-24T22:49:56.000Z

2026-11-25 · Filing guide recheck

Set the workflow label to `next:plan`.

[#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- bkit-guide-recheck-20261125 -->

## Issue comment — posted 2026-12-01T07:50:15.000Z

2026-12-01 · Tightened into build-ready `change`-shape spec (`next:build`, board `Ready`) per decisions `980-debug-reproduced-green-no-fix-fails` and `980-include-no-fix-concerns-defer-default-repro`. Verified against `dev` (`cac0183e4`) with `bkit tests plan-check --existence=report` (4 tasks in 1 group, 7 tests, 0 open questions).

## Issue comment — posted 2026-12-04T01:30:19.000Z

**2026-12-04 — one finding from the Project goals audit folded in here.** Source: [#1012 — Project goals audit](https://github.com/cbartens/bkit/issues/1012), part of item Q18.

**"Reproduced: YES" is only the subagent's word.** The engine records it without ever running the test the subagent names (`steps.ts:1233`). So a debug run can claim it reproduced a bug when no failing test exists, or when the named test actually passes. This is the other half of this issue. Here, a bug that tests don't catch still ends as PASS. There, a reproduction is accepted without anyone checking it.

Proposed change: before `Reproduced: YES` counts, the engine runs the named test file and requires it to fail (red) at the pre-fix commit. If it passes or can't be found, the step records the reproduction as not proven.
