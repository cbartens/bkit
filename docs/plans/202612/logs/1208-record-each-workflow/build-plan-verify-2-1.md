Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: none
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

None

## Notes

- Mode `Group`, group 2, attempt 1: one task (TASK 11), judged against `build-diff-2-1.md`. No `Deviations` section in the brief and no earlier group 2 verify or remediation log.
- Tests run: `pnpm -s bkit:test:file scripts/harvest/bkit-harvest.test.mjs` passed 81 of 81, both planned TASK 11 tests included.
- Fixture home: every file under `scripts/harvest/fixtures/` is tracked (force-added past the unanchored `harvest/` ignore line). Each host has a main chat and a subagent chat: Claude Code `agent-a`, Codex `child-1` (`parent_thread_id` set), OpenCode `ses_child` (`parent_id` `ses_root`), Cursor CLI `cli-sub`, Antigravity `ag-child`. Codex has a `sessions/` rollout, its `.jsonl.zst` copy and an `archived_sessions/` rollout. A text and binary search of the fixtures for a home-folder path found none; the same search found its known hit (`/work/widget`).
- Snapshot: built from `scripts/harvest/bkit-harvest.mjs` at `9fd0d7464`, which is before the first commit that changes that file (`9e21f0a18`). Rebuilding the report with the current harvest and diffing it to `five-hosts-stats.md` shows Claude Code, Codex and OpenCode unchanged. All Cursor and Antigravity changes come from subagents now folding under their parent. The one gap is that the test does not pin those changes.
- Codex count change: I checked it myself. The old harvest (`9fd0d7464`) and the current one each scanned the real home's Codex files into a fresh scratch ledger. Both returned the same `found` count and the same chat rows, and no key appeared twice. The current harvest has slightly fewer model calls, as expected from the listed fix that drops copied parent history. `listCodex` neither double counts nor folds wrongly, and the earlier rise came from comparing two scans run under different conditions. So there is no fix to make and nothing to add to § Success Criteria. No real-home figure is recorded here.
- Test-first audit (`build-tests-green-2-1.md`): `Enforced: true`, `Gaps: 0`, `Unproven: 0`. Already landed: `the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent`. The tests step's reason: `listCodex` already keys each rollout by `session_meta.payload.id` and keeps the biggest copy, and `groupByRoot` folds the subagent, so no chat or call is counted twice. No gap.
- Derived Test Matrix: both TASK 11 rows are named in its `TEST FIRST`, and both tests exist and pass. The second row's test is not named in `DONE WHEN`, which the passing test makes moot. Documentation Updates rows belong to TASK 10 (group 3), so they are out of scope here. No error logging changed in this group.
- Decision record `build-decision-1-1.md` (group 1) Q3 chose fix-now for the Task 4 comparison. TASK 11 is that fix and accepts no gap here.
- Out-of-scope find, proposed separately and not a gap: the tracked group 1 logs `build-decision-1-1.md` (Q3), `build-plan-gaps-remediate-1-1-log.md:13` and `build-plan-verify-1-2.md:51` hold real-home chat counts. They were written by workflow steps before TASK 11 and are not files TASK 11 creates or updates. Read literally, they conflict with TASK 11's `DONE WHEN` clause "no tracked file holds a real-home number or path", so the owner should decide whether to scrub them.

## Identified Gaps Log

TASK 11: `scripts/harvest/bkit-harvest.test.mjs` `harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes` checks the Cursor and Antigravity reports only by their chat count (`chatsIn(now) <= chatsIn(before)` and `<`), so any other changed line in those two reports passes; the UPDATE field requires every differing line to match a listed § Success Criteria fix. Today the 14 differing hunks all come from the subagent fold (checked by rebuilding the report), so the code is right and only the test is too loose: pin the expected Cursor and Antigravity differences (or a post-move snapshot of those two reports) so a change outside the listed fixes fails — Fixable: true
