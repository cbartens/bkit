Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **Two design-required `providers.md` lines have no build or verification task.** The design's WS-7 scope says `providers.md` names `compactionRulesRereads` as the run-time route signal (D30), and WS-11 and D11 say it records `rootConversationId` as Antigravity's subagent marker; Task 15's `UPDATE` list and its `DONE WHEN` name neither, so add both to Task 15's `UPDATE` line and its `DONE WHEN` check. (plan edit)
  **Location:** `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md:874-878` (Task 15)
  **Confidence:** proven
  **Evidence:** `plan-input-1.md` design WS-7 Scope ("`compactionRulesRereads` named as the run-time signal (D30)"), WS-11 Scope ("`rootConversationId` as the subagent marker"), D11 ("`rootConversationId` is recorded in `providers.md` as Antigravity's subagent marker"); `rg 'compactionRulesRereads|rootConversationId' .bkit/core/.bkit/providers.md` finds no match today, so no existing line covers them.

## OPTIONAL

- **The Cursor "no route" fallback is never defined.** Success criterion 2 and Tasks 2 and 3 say a failed Cursor surface records "the fallback", but Q4 A puts the fallback line only in the Antigravity recommendation, so no task says what a Cursor owner does; name the Cursor fallback (for example, the owner sends the fixed text by hand) in Task 2 and Task 15.
  **Location:** `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md:626`, `:637`, `:270-272`
  **Confidence:** likely
  **Evidence:** Success Criteria 2; Task 2 `DONE WHEN` ("records "no route" with the version and the fallback"); Q4 A; Task 14 (Antigravity only).
- **Q1 does not lead with plain English in its options and recommendation.** Option A opens with `.bkit/core/hooks/antigravity-hook.js`, option B with the read-guard path, and the recommendation with `Decision order` step 3 and `parts.test.ts`, before saying plainly what each choice does; restate each option and the reason in plain words first (for example "put the check in the one hook that runs it"), then name the files.
  **Location:** `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md:249-251`
  **Confidence:** likely
  **Evidence:** Contract **Open questions**, second bullet ("in plain English, before naming any file, test or identifier").
- **Task 4 has no Q3 B branch.** Task 3 handles Q3 B for "both desktop apps", but Task 4's `DONE WHEN` still requires the owner to have run `/compact` in the Antigravity App, so under Q3 B Task 4 can never be done; add the same "**If** Q3 is answered B" branch to Task 4.
  **Location:** `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md:637`, `:649`
  **Confidence:** likely
  **Evidence:** Task 3 and Task 4 `DONE WHEN`.
- **A partial last transcript line can lose a `CHECKPOINT`.** The stand-in finds "the last complete" `CHECKPOINT` record, yet the matrix row says `agOffset` "advances to the bytes read"; if the host is still writing the record when the hook reads, moving `agOffset` past the cut line skips that compaction for good. Advance `agOffset` only to the end of the last complete line, and add an edge case and test for a torn last line.
  **Location:** `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md:171`, `:501`, `:803`
  **Confidence:** possible
  **Evidence:** `Architecture & Component Changes` Antigravity block; `Derived Test Matrix` row "a `CHECKPOINT` before `agOffset` never fires again, and `agOffset` advances to the bytes read".
- **The resume matrix row names the wrong target file for its Codex half.** The row "A resume, startup or clear session start keeps today's startup line on Claude and Codex" targets only `preflight-sh.integration.test.ts`, but the Codex test Task 5 relies on lives in `session-rules-advisory.integration.test.ts:561`; split the row or name both files.
  **Location:** `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md:143`, `:671`
  **Confidence:** proven
  **Evidence:** `preflight-sh.integration.test.ts:330` (Claude case), `session-rules-advisory.integration.test.ts:561` (Codex case).
- **The Static matrix row has no target file.** Its `Target file` cell lists three commands (`bkit check`, `pnpm bkit:lint:prose`, `pnpm bkit:text:ceiling check`) instead of a file; name the files they check, or drop the row since Task 17 is a landing chore with `TEST FIRST` n/a.
  **Location:** `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md:185`
  **Confidence:** likely
  **Evidence:** Contract **Scenario detail** ("one row per testable behaviour, each with a target file").
- **The "old installed driver" edge case is never checked.** WS-7 asks the dogfood run to show that old installed drivers keep the rules-only line and that `bkit check` reports them, but Task 17's packed-tarball run checks only a fresh install and upgrade; add an upgrade-from-the-previous-release step, or state that the existing stale-block check already covers it.
  **Location:** `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md:122`, `:899`
  **Confidence:** likely
  **Evidence:** Edge Cases row "An installed driver predates this change"; design WS-7 Scope (dogfood bullet).
- **The cost of the Cursor `postToolUse` process is not measured.** `Breaking Changes` says every Cursor tool call now also starts `node .cursor/hooks/bkit-rules.cjs`, while Task 12 measures only the Antigravity stand-in's latency; record the Cursor driver's added latency per call in the Task 2 live-check row too.
  **Location:** `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md:215`, `:626`
  **Confidence:** possible
  **Evidence:** `Breaking Changes & Naming Review` second bullet; Task 2 and Task 12 `DONE WHEN`.

## OUT OF SCOPE

- **`docs/security.md` does not describe the per-user OS-temp hook state dir.** `Documentation Consultation` marks security coverage `partial` and takes no action. The stand-in's claim entries and the rename temp files widen what lives there, so a short trust-boundary line for that dir could be proposed as a separate docs change.
  **Location:** `docs/plans/202612/logs/1305-compaction-re-read/plan-v1-draft.md:396`
  **Confidence:** likely
  **Evidence:** `Documentation Consultation` security row.
