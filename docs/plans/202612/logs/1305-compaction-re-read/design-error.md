Step 10 (Summary) sub-step 5: `bkit workflows summary` printed verdict FAIL (failures 1).

Reasons it printed:
- design-spike FAIL
- design-apply-review CONCERNS
- design-organise CONCERNS
- 7 grill answer(s) assumed without the owner
- 6 deferral(s) from this run remain open

The spike's FAIL records four design claims that live runs disproved: Cursor `sessionStart` does not re-fire after `/compact`; Cursor `preToolUse` fires only for shell calls; the Cursor CLI also runs `.claude/settings.json` hooks and the Claude preflight hook wipes the run record; Antigravity `initialNumSteps` never drops at a compaction. `design-v2-reviewed.md` and `design-v3-organised.md` revised the design to the spike's evidence (D4, D10, D11, D23, D27), and the organised design's own verdict after the settled questions is PASS. Open question 1 (run-specific text in the message, departing from owner decision `700-session-start-rules-read-advisory`) stays open for the owner.

Final design: docs/plans/202612/logs/1305-compaction-re-read/design-v3-organised.md
