## Settled questions

- Q1 — Where the Antigravity compaction check lives
  - Settled: B) Put the check in the managed block of the Antigravity read guard, the one hook that runs it, and add no new shared part.
  - Step: 3
  - Reason: The repo's own parts test requires every shared part to be used by at least two hosts, and host-only code already lives in that host's own hook; the design's Reuse row places the check in the read guard's process, Antigravity only, and B keeps clear of the shared helper that #1290 also edits.
  - Evidence: .bkit/core/engine/render/parts.test.ts:108
- Q4 — Which compaction recommendations carry the message
  - Settled: A) Add the line only to the Antigravity recommendation.
  - Step: 3
  - Reason: Success criterion 3 and the workstream title name only the Antigravity App fallback, and on OpenCode the hook already delivers the message itself, so the line would arrive twice there.
  - Evidence: docs/plans/202612/1305-compaction-re-read-design.md:496
- Q5 — Whether the agent also sees the line meant for after a compaction
  - Settled: A) Put the line to send after /compact in the tracker comment only, and keep the progress line as it is today.
  - Step: 6
  - Goal: Fewer tokens
  - Reason: The agent reads none of the extra text and never re-reads its files before a compaction has happened, while the owner still finds the line in the tracker comment where the recommendation is already posted.
  - Evidence: goal:Fewer tokens
