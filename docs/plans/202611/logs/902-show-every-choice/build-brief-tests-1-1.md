# Brief: group 1 — Record each choice in the engine (tests)

Plan: Show Every Choice Taken Without the Owner Implementation Plan

## Why and what

### Context & Goals

When an ask point (`package.json` `bkit.workflows.<workflow>.<point>`) has `"ask": false`, or the run is headless (GitHub Actions, where nobody can answer), the workflow takes a choice on the owner's behalf and carries on. Today the same event ends four different ways:

<!-- prettier-ignore -->
| Where | Choice taken without asking | Written down today | In `{workflow}-summary.md` today |
| --- | --- | --- | --- |
| `/bkit-design` Step 3 Grill (`design.grill`) | Every interview answer: the recommendation | `design-grill-{RUN}.md` `### Assumed, not confirmed` | No |
| `/bkit-build` Decision Pause (`build.verify`, `build.challenge`, `build.tests`) | `Accept`, `Fix now`, the loop's `Try again` / `Decide` / `Stop` | `build-decision-{RUN}-{K}.md` `Decision:` lines (`applyRecommendations`, `.bkit/core/engine/commands/workflow/decisions.ts`) | Only `Accept (assumed)`, under `## Risks and Action Items` |
| `/bkit-debug` Loop Question (`debug.fix`, `debug.soak`) | Another fix or soak attempt when progress is stuck or worse | Chat only (`bkit-debug.md` § Loop Question sub-step 1) | No |
| `/bkit-ship` Confirm Assumed Items (headless) | Merge with build's assumed accepts unconfirmed | One `needs-decision` row each in `docs/deferrals.jsonl` | Yes, `## Ship Completed with Assumed Items` |

The summary file is the run's last message (`workflows close --final-return`) and is posted verbatim as the summary comment (`steps finish --comment-body`, `buildComment` in `.bkit/core/engine/commands/workflow/issues.ts`), so a choice the summary leaves out never reaches the owner.

**Goals:**

- One record per choice: an `auto-decision` row in the run's `status.jsonl`, written only by the engine (`bkit decisions record`, and `bkit decisions apply --by=headless` for build). The build decision file stays the detailed record, and the row points at it.
- One summary section, `## Decisions Taken Without You`, right after `## Verdict` in all five workflow summaries. Build's `- Assumed, not confirmed:` lines and ship's `## Ship Completed with Assumed Items` heading move into it, so nothing is listed twice.
- At ship, the section also lists the auto-decisions of the feature's earlier design, build and debug runs.
- The verdict follows the owner's decision 1: only items that need confirmation (assumed accepts, assumed grill answers) hold a verdict at CONCERNS.
- Each line uses #895's `Default if unanswered:` wording (`taken as A`, `the design assumes A`, `written as a needs-decision deferral`), so the question and the summary line match.
- How each point routes does not change; only what is recorded and shown changes.

**Order with the two related plans:**

- #895 is a declared blocker. It rewrites the decision-file item layout and `parseDecisionItems`, which this plan's summary reads through the same function. Build waits until #895 lands.
- #911 removes ship Steps 11 and 12. On `dev` at this plan's base (`1afb96fd3`), #911 is planned but not built, so `bkit-ship.md:861` still narrates `fix round taken without asking`. This plan builds after #911 and records no ship Step 11 row (Open Question Q1). The order is a precondition of Task 7, not a red test: Task 7's `ship.merge` guard fails in the suite while that narration exists, so the order is also enforced in the codebase.
- Line numbers in this plan are against `1afb96fd3`. #895 and #911 move them, so the build re-points each anchor by symbol, never by renumbering.

**Related Issues:**

- #895 — One question format for every owner question in the workflows (OPEN)
- #860 — Move deterministic bookkeeping and safe recovery into the engine (OPEN)
- #911 — Ship: a failed merge never reaches the diagnose and fix steps (OPEN)
- #836 — Record which host and model ran each workflow (OPEN): it changes `session` rows and host classification in the same `status.jsonl` and `run-facts.ts`; this plan's `why` and `runtime` come from `classifyAt`, which #836 leaves unchanged.

---

### Narrative

Every choice a workflow takes on the owner's behalf, because `ask` is false or the run is headless, is written down once in the same place and listed in one section of that workflow's end summary. The owner can read the final message, or the summary comment on the issue, and see every such choice: what was decided, why it was recommended, and whether it still needs their confirmation.

### Success Criteria

- With every ask point set to `"ask": false`, a run of each of design, build, debug and ship that hits an ask point ends with a `## Decisions Taken Without You` section listing every choice taken at that point.
- No ask point routes past a question without writing a record; a test fails if a new ask point skips it.
- A headless run's issue comment shows the same section as the session's final message.
- The ship summary lists the auto-decisions from all of the feature's earlier runs.
- Runs started before the change (status files with no `auto-decision` rows) still produce a summary.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Listing routine continues (a debug attempt while progress improves, a ship fix round after a `PASS` diagnosis) | They never ask even with `ask` on, so no Success Criterion counts them; the owner declared them not listed (decision 3, issue comment 2026-11-10T06:57:50Z). Deferral `902-routine-continues-not-listed` | Issue § Constraints and non-goals |
| Listing grill answers assumed because the owner stopped the interview | The issue's Outcome covers only choices taken because `ask` is false or the run is headless; the owner was asked. Deferral `902-grill-stop-assumptions-not-listed` | Open Question Q3 |
| How questions are worded when they are asked | Declared not in scope by the issue; #902 only reuses #895's phrases. Deferral `902-question-wording-in-895` | #895 |
| A record for ship Step 11's fix round | The owner's scope change from #911 removes the step, so no Success Criterion needs a ship row once #911 lands (Open Question Q1). The row is `Exempt` only under Q1's answer A: if the owner answers B, Success Criterion 2 needs the record, and it moves into the runbook as a task. Deferral `902-ship-step-11-fix-round-record` | #911 |

## Where it fits

- Group 1: Record each choice in the engine — this group
  - TASK 1: Add `bkit decisions record`; refuse the type in `status row`; skip it in step minutes — open
  - TASK 2: Add `decisions record --from-grill` — open
  - TASK 3: `decisions apply --by=headless` takes `--point` and writes one row per settled item — open
- Group 2: One summary section; every ask point writes the record — next
  - TASK 4: Render `## Decisions Taken Without You` from the run's own rows — open
  - TASK 5: Roll up the feature's earlier rows at ship; remove the old ship heading — open
  - TASK 6: Build and debug write the record — open
  - TASK 7: Design records its assumed grill answers; every ask point is classified — open
- Group 3: Wired path, docs and generated files — later
  - TASK 8: Run the exact workflow lines through the built CLI under `GITHUB_ACTION` — open
  - TASK 9: Update the workflow contract and the testing doc — open
  - TASK 10: Regenerate the mirrors, the built CLI and the capability register — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add `bkit decisions record`; refuse the type in `status row`; skip it in step minutes
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: a `record` verb with `--file`, `--workflow`, `--point`, `--question`, `--chose`, `--reason` and `--artifact` (no `--needs-confirm` flag; `needsConfirm` is false on a plain `record` row); `why` and `runtime` from `classifyAt`; validation per `Architecture & Component Changes`, each refusal naming the refused value; one row through `appendLine`
  - **READ:** `askPoint` in `.bkit/core/engine/commands/workflow/counters.ts`: unknown point → exit 2
  - **READ:** `ASK_POINTS` in `.bkit/core/engine/shared/settings.ts`: the seven points
  - **READ:** `classifyAt` in `.bkit/core/engine/commands/workflow/runtime.ts`: the runtime classification
  - **READ:** `appendLine` in `.bkit/core/engine/ledgers/status.ts`: the row append
  - **READ:** `statusTimestamp` in `.bkit/core/engine/ledgers/status.ts`: the row's `at`
  - **UPDATE:** `statusCommand` in `.bkit/core/engine/commands/workflow/status.ts`: a type → verb map beside `FOLDED_TYPES`; `row --type=auto-decision` exits 2 naming `bkit decisions record`
  - **UPDATE:** `MARK_ROWS` in `.bkit/core/engine/commands/workflow/run-facts.ts`: add `auto-decision`
  - **UPDATE:** `MARK_ROWS` in `scripts/harvest/bkit-harvest.mjs`: add `auto-decision`, so its parity test `scripts/harvest/bkit-harvest.test.mjs` `MARK_ROWS is the engine's` stays green
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: `pnpm cli:sync` regenerates the `decisions` table, so `.bkit/core/engine/tools/cli-doc.test.ts` stays green
  - **DONE WHEN:** `bkit decisions record` exists with the flags above and has no `--needs-confirm` flag, and the eight tests below pass; `pnpm typecheck`, `.bkit/core/engine/tools/cli-doc.test.ts` and `pnpm test:harvest` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions record > writes one auto-decision row with why and runtime from the runtime classification` fails on no row being appended, or a row without why "ask:false" with `BKIT_RUNTIME=LOCAL` set (so the CI lane's `CI` / `GITHUB_ACTIONS` cannot make it read `headless`)
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions record > sets why to headless under GITHUB_ACTION` fails on the row's why not reading "headless" with `BKIT_RUNTIME=GITHUB_ACTION`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions record > refuses a point of another workflow or an unknown point` fails on the verb accepting `--workflow=debug --point=build.verify` and writing a row, instead of exit 2 with "unknown point" or a workflow mismatch on stderr, never the CLI's `unknown flag` or unknown-verb refusal
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions record > refuses an empty or multi-line field and writes nothing` fails on a `--reason` with a line break reaching the status file instead of exit 2 naming the "line break"
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions record > exits 3 and writes nothing when the status file is missing` fails on the verb creating `status.jsonl` instead of exit 3
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions record > refuses an absolute or out-of-repo --artifact and writes nothing` fails on an `--artifact=/tmp/x.md` or `--artifact=../outside.md` row reaching the status file, instead of exit 2 with stderr naming the "--artifact" path
    - `.bkit/core/engine/commands/workflow/status.test.ts` `bkit status row > refuses --type=auto-decision and names bkit decisions record` fails on the generic writer appending the row instead of exit 2 naming "bkit decisions record"
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `runStatusRows / stepsBlock / ciList > stepsBlock skips auto-decision rows in step minutes` fails on an `auto-decision` row splitting a step's minutes

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Add `decisions record --from-grill`
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: `--from-grill={file}` parses `### Assumed, not confirmed` `- Q{n} {title}: {answer}` lines into one row each, split at the first `: ` (`needsConfirm` true, `artifact` the grill file); `None.` → zero rows; only `--point=design.grill`, and no `--question` / `--chose` / `--reason` beside it; all-or-nothing; each refusal names the heading, the line, the point or the flag it refuses
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: `pnpm cli:sync` adds the flag
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the six tests below pass, and `cli-doc.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions record --from-grill > writes one row per assumed grill answer, each needing confirmation` fails on two assumed lines giving fewer than two rows, or rows with `needsConfirm` false
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions record --from-grill > writes nothing and exits 0 for None.` fails on a row written for the `None.` line, or on a non-zero exit
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions record --from-grill > refuses a grill file with no Assumed, not confirmed heading` fails on exit 0, or on an exit 2 whose stderr does not name "Assumed, not confirmed" (the CLI's `unknown flag --from-grill` refusal does not count)
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions record --from-grill > refuses a malformed assumed line and writes no row at all` fails on the good lines before the bad one being written, or on stderr not quoting the malformed line "- Q3 no colon here" (the CLI's `unknown flag --from-grill` refusal does not count)
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions record --from-grill > refuses a point other than design.grill, or --question/--chose/--reason beside it` fails on `--point=build.verify` or a `--chose` beside `--from-grill` writing rows, instead of exit 2 with stderr naming the refused "design.grill" point or the refused flag
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions record --from-grill > splits each assumed line at the first colon, so the answer keeps its own` fails on `- Q3 Format: CSV: one file per day` giving a row whose chose is not "CSV: one file per day"

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `decisions apply --by=headless` takes `--point` and writes one row per settled item
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: the `apply` verb's `--by=headless` branch gains a required `--point` (a `build.*` point, refused with a message saying so); checks `status.jsonl` beside the decision file before writing anything (exit 3); appends one row per `applied` item (`needsConfirm` = `assumed`, `q` = `n`, `chose` with its letter) before it writes the decision file, the loop item alone on `Try again`, none for hard blockers; output key `recorded`
  - **READ:** `applyRecommendations` in `.bkit/core/engine/commands/workflow/decisions.ts`: `applied` and `loop`
  - **READ:** `parseDecisionItems` in `.bkit/core/engine/commands/workflow/decisions.ts`: the items after applying
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: the existing `bkit decisions apply --by=headless` tests, and the `assumed()` helper of `describe("bkit decisions apply --by=owner and pending")` (line 460, which runs `apply --by=headless` with no `--point` and no status file), pass `--point` and create the status file; these edits land in the group's tests step, before the red
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: `pnpm cli:sync` adds the flag and output key
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the six tests below, the updated existing apply tests and every `pending` / `--by=owner` case built on `assumed()` pass, and `cli-doc.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions apply --by=headless > writes one auto-decision row per item it settles` fails on an `Accept (assumed)` and a `Fix now` item giving no rows, or the Accept row without `needsConfirm` true and its `q`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions apply --by=headless > writes the loop answer alone on Try again` fails on the status file not holding exactly one row, the "Try again" loop row, or on the waiting items getting rows next to it
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions apply --by=headless > writes no row for a hard blocker` fails on exit 4 leaving a row for the question with no recommendation, or on the settled items of the same file getting no rows (a handler that returns before appending on exit 4)
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions apply --by=headless > refuses a missing --point and writes nothing` fails on the decision file being rewritten without `--point`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions apply --by=headless > refuses a point outside build` fails on `--point=debug.fix` being accepted, or on an exit 2 whose stderr does not say the point must be a "build." point (the CLI's `unknown flag --point` refusal does not count)
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions apply --by=headless > exits 3 and leaves the decision file unchanged without a status file` fails on `Decision:` lines being written before the missing status file is noticed

<!-- bkit:task 3 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `decisions record` writes one `auto-decision` row whose `why` and `runtime` come from the runtime classification | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| `decisions record` refuses a point of another workflow, an unknown point, an empty choice and a multi-line field | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| `decisions record` never starts a status file (exit 3) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| `decisions record` refuses an absolute or out-of-repo `--artifact` and writes nothing | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| `status row` refuses `--type=auto-decision` and names `bkit decisions record` | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 1 |
| Step minutes skip `auto-decision` rows | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| `decisions record --from-grill` writes one row per assumed grill answer, each needing confirmation | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `decisions record --from-grill` writes nothing for `None.` and refuses a malformed grill file | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `decisions record --from-grill` refuses a point other than `design.grill`, and `--question`, `--chose` or `--reason` beside it | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `decisions record --from-grill` splits each assumed line at the first `: `, so an answer keeps its own colon | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `decisions apply --by=headless` writes one row per item it settles, none for a hard blocker, and the loop answer alone on `Try again` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| `decisions apply --by=headless` needs a build `--point` and a status file, and writes nothing without them | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |

## Deviations

Plan currency FAILED (see docs/plans/202611/logs/902-show-every-choice/build-plan-current.md); the plan is NOT revised and you must not revise it. Follow the findings where the plan names old equivalents:
- Intent is ONE record per choice: reuse the existing `decision-answer` rows from #958 (decisions.ts apply --by=headless, appendRow ~:253, :673). Add NO second `auto-decision` row type.
- Use `ENGINE_ROW_TYPES` (ledgers/status.ts) instead of the planned `OWN_VERB_TYPES` map, `appendLocked` for the locked append, the 8 `ASK_POINTS` (incl. build.holistic), and `decisionItems(read, rel)` in summary.ts instead of `parseDecisionItems`. Ship confirm/reject/defer are `decision-answer` rows; the owner's reason uses `--reason-file`.
- A planned test that already passes and cannot go red: follow the tests step's own route for it; do not invent one.
- If a task has nothing left to build because #958 already did it, or the engine refuses with no route, STOP and report the exact state in your log.
