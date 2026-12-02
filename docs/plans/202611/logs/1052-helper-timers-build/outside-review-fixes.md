# Outside review fixes

The held build ended at `70a8500d15fa56cd1454841ccdb7b05949ed4bf8`. Its full-suite and planned-test results belong to that commit. This report records the follow-up checks on 2026-11-27 in the issue worktree. Times are AEST.

## Diagnostic evidence

The original compiled CLI ran a real Vitest fixture through `tests run`. Two inputs failed with the same class and display name and different messages in a single JUnit report. The formal gate exited 1 and counted both. The unchanged-file rerun produced one passing case. The held CLI reported diagnostic PASS. After a tracked source edit, the held CLI again ran the file and reported PASS. Three focused regression checks failed as expected at 14:11.

The fix retains each case in a report and counts a byte-identical copy of that report once for the diagnostic. Each rerun case can establish at most one original result. The formal gate's counts still include its original evidence. The comparison records the failed gate's tested snapshot, original cases and the command arguments for each executed file. It verifies source before and after the rerun. Insufficient original evidence or source changes leave the comparison unknown.

The rebuilt CLI returned `unknown` with `sourceStatus: verified` for the two failures and single passing rerun. The evidence retained both failure messages and the argument list for `pnpm bkit:test:file tests/a.test.js`. After the source edit, it returned `unknown` with `sourceStatus: changed` and ran zero diagnostic files. The formal count remained two. The original log, JUnit report and formal result row were byte-identical before and after both comparisons. The same queued check ran all five diagnostic, JUnit and snapshot test files. All 344 tests passed between 14:38:50 and 14:39:59, exit 0.

## Generator queue identity

The original renderer-lock regression used a private occupied slot. Vitest published its directory filter as its gate name. The helper observer looked for the assigned helper name in the same checkout. The regression exited 1 at 14:11:01. The repair carries the helper identity through the existing generator and Vitest lock path. Unnamed standalone Vitest runs keep their filter-based name.

The six lock, prompt and instruction test files ran from 14:34:54 to 14:35:32, exit 0. They had 228 passes and three conditional skips. The real `pnpm bkit:generate` ran in an isolated checkout from 14:36:21 to 14:38:17, exit 0, with all 290 renderer tests passing. During controlled contention, the public observer reported unknown, waiting and then running. It credited 551.469 ms of continuously verified waiting time. All 11 generated mirrors and the install manifest matched. The renderer snapshots stayed byte-identical.

The revised CLI built and type-checked. The full static gate ran from 14:46:49 to 14:48:01 and exited 0, with zero new or worsened findings. The text ceiling check passed at 77,966 prompt words and 57,687 workflow words.

See [the closing-journal reconciliation](outside-review-journal.md) for the original step receipts and conditional skips.
