Verdict: FAIL
Affected: 4

<!-- verdict:end -->

# Plan Currency

## Affected Tasks

### TASK 3 — `decisions apply --by=headless` takes `--point` and writes one row per settled item

- **Class:** Broken
- **Landed change:** `724848c61` feat(958-agents-orchestrator-write): agents write their own reports and the engine checks them.
  - `.bkit/core/engine/commands/workflow/decisions.ts:294` `applyRecommendations` changed from `(text, runtime, why) → {text, applied, hardBlockers, loop}` to `(items, hasLoop, runtime, why) → {rows, applied, hardBlockers, loop}`.
  - `.bkit/core/engine/commands/workflow/decisions.ts:673` `apply --by=headless` no longer writes the decision file. It appends one `decision-answer` row per settled item (`by: "headless"`, `assumed`, `runtime`, the reason inside `answer`) to the `status.jsonl` beside the decision file through `appendRow` (`decisions.ts:253`, `appendLocked`), and exits 3 (`EXIT_NO_STATUS`) before writing anything when that file is missing or malformed.
  - `.bkit/core/engine/ledgers/status.ts:563` `DecisionAnswerRow` and `:522` `ENGINE_ROW_TYPES` make that row the engine-only record of each headless build choice; `.bkit/core/.bkit/workflows.md` § `/bkit-build` Decision Pause `Accept (assumed)` bullet names it.
  - `DecisionItem` and `parseDecisionItems` moved to `open-decision.ts` (import at `decisions.ts` head); the `assumed()` helper in `decisions.test.ts` already writes the status file (`composeCounted`).
- **Why Broken:** the task's work has partly landed in another shape, and the contract it builds on is gone. The test `exits 3 and leaves the decision file unchanged without a status file` already passes, so it cannot go red. `writes one auto-decision row per item it settles` duplicates the existing `decision-answer` rows, so each headless build choice would get two status rows, against the plan's goal "One record per choice". The "rows first, then the decision file" ordering has no decision-file write left to order against.
- **A re-run must resolve:**
  - Whether build's headless choices are recorded by the existing `decision-answer` rows (`by: "headless"`) and the summary reads them. Task 3 then shrinks to what those rows lack (the ask point: `--point`, or derived from the `From:` header). The alternative is to keep a separate `auto-decision` row and justify the second record.
  - Carry that choice through every place that consumes build rows: Tasks 4, 5, 6 (`--point={PAUSE_POINT}`), 8 and 9; § Data Schema Changes (`auto-decision` writers, `q`, `needsConfirm`); § Breaking Changes row 1; the Edge Cases rows on exit 3 and exit 4; and Task 3's six Derived Test Matrix rows.
  - Re-point `applyRecommendations`, `parseDecisionItems` and the `assumed()` helper to their current signatures and homes.

### TASK 1 — Add `bkit decisions record`; refuse the type in `status row`; skip it in step minutes

- **Class:** Reword
- **Landed change:**
  - `7ae1a3e8b` feat(860-move-deterministic-bookkeeping): `.bkit/core/engine/ledgers/status.ts:1115` `appendLocked` is the shared locked append the plan said both writers use once it lands; `decisions.ts:253` `appendRow` already appends through it.
  - `724848c61` feat(958-agents-orchestrator-write): `.bkit/core/engine/ledgers/status.ts:522` `ENGINE_ROW_TYPES`, and its refusal in `status row` at `.bkit/core/engine/commands/workflow/status.ts:1024` (beside `FOLDED_TYPES`, `status.ts:398`), already refuse engine-only types and name their verb. The planned `OWN_VERB_TYPES` map would be a second mechanism for the same job.
  - `3e08269f7` feat(951-build-repeat-whole): `.bkit/core/engine/shared/settings.ts:91` adds `build.holistic`, so `ASK_POINTS` holds eight points, not "the seven points".
- **A re-run must resolve:**
  - Name `appendLocked`, not a bare `appendLine`, as the row append.
  - Add `auto-decision` to `ENGINE_ROW_TYPES` and to the verb named in the `status.ts:1024` refusal message, instead of a new `OWN_VERB_TYPES` map; update the Architecture § `status.ts` text and the Reuse Inventory row to match.
  - Say eight `ASK_POINTS` entries, `build.holistic` included.

### TASK 5 — Roll up the feature's earlier rows at ship; remove the old ship heading

- **Class:** Reword
- **Landed change:** `724848c61` feat(958-agents-orchestrator-write).
  - `buildSummary` now reads every decision file's items through `decisionItems(read, rel[, workflow])` from `open-decision.ts`, which folds the `decision-answer` rows beside the file (`.bkit/core/engine/commands/workflow/summary.ts:708` `acceptItems`, `:725` `unconfirmed`). It no longer uses `parseDecisionItems` from `decisions.ts`.
  - The decision-file lines the task's READ cites (`decisions.ts` base lines 527, 531 and 583: `Decision: Accept — … confirmed at ship`, `Rejected:`, `Deferred: needs-decision`) are gone. The states at ship are now `decision-answer` rows with `workflow: "ship"`: confirm `decisions.ts:844`, reject `rejected: true` at `:853`, defer `deferred: "needs-decision"` at `:967`.
  - `--by=owner` takes `--reason-file` (`decisions.ts:618`), not `--reason`.
- **A re-run must resolve:**
  - Read each rolled-up build item's state at ship with `decisionItems(read, rel)`, not `read` + `parseDecisionItems`, in the Architecture § `summary.ts` and `workflows.ts` text and in Task 5's UPDATE.
  - Replace the READ of `decisions.ts` lines 527, 531 and 583 with the `decision-answer` row shapes. Build the state-at-ship fixtures by running `decisions apply --by=owner --confirm|--reject --reason-file=…` and `decisions pending --defer`.
  - Align the rolled-up build rows with Task 3's re-planned record.

### TASK 7 — Design records its assumed grill answers; every ask point is classified

- **Class:** Reword
- **Landed change:** `3e08269f7` feat(951-build-repeat-whole): `.bkit/core/engine/shared/settings.ts:91` adds `build.holistic` to `ASK_POINTS`. Its pauses set `PAUSE_POINT` = `build.holistic` (`.bkit/core/workflows/bkit-build.md:1043`, `:1083`) and reach the same `decisions apply --by=headless` line (`bkit-build.md:245`).
- **Why Reword:** the per-point classification table in Architecture § Tests `owner-wait-rows.test.ts` lists `build.verify`, `build.challenge` and `build.tests` only. Task 7's own rule ("An `ASK_POINTS` entry missing from the table fails the test") fails on `build.holistic` as written. The rest of the task holds: the precondition is met (`b46431c0d` fix(911-ship-failed-merge) leaves no `taken without asking` narration in `bkit-ship.md`), the grill step 5 `- **If** nobody was asked →` bullet and the `- Q{n} {title}: {answer}` format are unchanged, and `deriveContract` / `branchLines` are untouched.
- **A re-run must resolve:** add `build.holistic` → `decisions apply --by=headless --point={PAUSE_POINT}` in `bkit-build.md` to the classification table. Re-point the moved anchors by symbol: grill bullet line 312 → 320, `describe("source derivation")` line 154 → 133, instructions grill entry near line 10979.
