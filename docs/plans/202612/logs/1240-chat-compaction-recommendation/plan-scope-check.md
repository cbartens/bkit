Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **(plan edit) Untraced `EXTEND` rows in `Reuse Inventory` (`plan-v1-draft.md` lines 321–322):** Row 1 (`Configured compaction window reader`, `.bkit/core/engine/shared/settings.ts`) is marked `EXTEND`, but `.bkit/core/engine/shared/settings.ts` has no `[MODIFY]` entry in `Architecture & Component Changes` and no `UPDATE:` in any runbook task because `readBkitConfig(cwd).autoCompactWindow` already landed in P-1 (#1239) and is reused as-is. Similarly, Row 2 (`Host chat naming`, `.bkit/core/engine/commands/workflow/run-facts.ts`) is marked `EXTEND` while its justification states "reuse as-is" (`OPENCODE_SESSION_ID` is already wired in `HOST_CHAT_VARS`; the runbook's edits to `run-facts.ts` belong to Rows 4 and 7, not `hostChat`). Under the `Reuse Inventory` contract and Gate 2 (`every EXTEND landed in the artifact its row names`), every `EXTEND` row must trace to a `[MODIFY]` and a runbook task. Change Rows 1 and 2 from `EXTEND` to `USE-AS-IS` (or remove them from `Reuse Inventory` and keep them only as already-landed dependencies in `Context`).

## OPTIONAL

- **Plain English before identifiers in `Open Questions & Assumptions` Q1 (`plan-v1-draft.md` lines 180–184):** Q1's options A and B and its `Recommended` line lead with code/schema identifiers (`windowCrossedAdvised`, `sizeUnreadable`, `bkit workflows close`, `outcome.context`, `bkit stats`, and `C2`) rather than explaining what each option does and why A is recommended in plain English first. Reword Q1, options A and B, and the recommendation reason in plain English before naming the telemetry field names and command identifiers.
- **Exact `Reuse Check` row-title match on `[NEW]` parity test (`plan-v1-draft.md` line 449):** `#### [NEW] .bkit/core/engine/audits/templates/compaction-parity.test.ts` cites `Reuse Inventory` row `"Per-host compaction behaviour doc table and parity test"`, whereas the `NEW` row in `Reuse Inventory` (line 330) is titled `"Per-host compaction doc-to-engine parity test"`. Update line 449 to cite the exact row title.
- **Edge-case coverage for Q1 recovery, close-only unreadable chats, and reader boundaries (Tasks 1 and 4):**
  - In Task 4 (`run-facts.test.ts`), consider covering the Q1 scenario where one chat records an `unreadable` row on an earlier step and an `advised` row on a later step (verifying the chosen Q1 counting rule), as well as a chat that had no `unreadable` row during `steps finish` but whose transcript/DB is unreadable at `workflows close`.
  - In Task 1 (`chats.ts`), clarify that a transcript smaller than 256 KiB containing valid JSONL lines with no `PLANNER_RESPONSE` returns `no-tokens` (not `oversize-record`), and that `readOpencodeContextSize` scans `session_message` rows in `seq desc` order until it finds a completed assistant row carrying numeric `tokens.input` (so an aborted/tool-only latest row without `tokens` does not mask an earlier completed turn).
- **Track WS-7 `#690` recheck comment beyond advisory `Manual Verification` (`plan-v1-draft.md` line 675):** Design WS-7 includes posting the per-host lookup, spike results, and Cursor IDE / Antigravity IDE probes on `#690` (Grill Q6). Because `bkit-build-plan-tasks` has no GitHub MCP write tool, placing it in `Manual Verification` Step 3 is practical, but `Manual Verification` is marked advisory-only ("An unticked box blocks nothing"); add a short note in `Documentation Updates` or the runbook handoff so the orchestrator or owner executes Step 3 before closing `#1240`.

## OUT OF SCOPE

None.
