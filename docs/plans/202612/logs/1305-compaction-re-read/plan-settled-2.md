## Settled questions

- Q1 — Where the Antigravity compaction check lives
  - Settled: B) Put the check in the managed block of the Antigravity read guard, the one hook that runs it, and add no new shared part.
  - Step: 5
  - Reason: Corrects the earlier reason: the parts test only requires each part to be used at least twice, so it rules out neither option. The shared helper is spliced into 12 drivers on all five hosts, would need session-rules-advisory.js spliced into all of them, and is also edited by #1290, so B has the fewest moving parts once built.
  - Evidence: docs/plans/202612/1305-compaction-re-read-design.md:120
- Q5 — Whether the agent also sees the line meant for after a compaction
  - Settled: A) Put the line to send after /compact in the tracker comment when the comment posts; when it is not posted (tracker none or a failed post), the progress line carries it.
  - Step: 6
  - Goal: Fewer tokens
  - Reason: Corrected by the managed-run manager: step 1 keeps Success criterion 3, because on a tracker-none consumer or a failed post the owner would otherwise never see the line; in the normal posted case the agent reads none of the extra text.
  - Evidence: .bkit/core/engine/commands/workflow/steps.ts:2481
