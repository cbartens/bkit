Verdict: PASS
Fixed: 4

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 4 temporary folder made after the deletion — the folder is made before the first deletion, the commit reads its paths from stdin and needs none, and an unusable TMPDIR now deletes nothing (.bkit/core/engine/commands/workflow/plans.ts)
DONE — Gap 2: TASK 4 second error replaces the first in prune --all — both failures are reported in one error, so every file is named with its recovery command (.bkit/core/engine/commands/workflow/plans.ts)
DONE — Gap 3: TASK 7 paths left alone not named — they are read after the last restore attempt by comparing content with the base commit, and pruneFeature keeps the sentence after a failed deletion (.bkit/core/engine/commands/workflow/plans.ts)
DONE — Gap 4: TASK 8 no recovery command when the temporary folder cannot be made — same root cause as Gap 1: nothing is deleted in that case (.bkit/core/engine/commands/workflow/plans.ts)
Note — recovery command: xargs -0 -r is replaced by git reset --pathspec-from-file, fed by the same staged-deletion list plus one path that matches nothing, so the list is never empty. Run on Linux only.
