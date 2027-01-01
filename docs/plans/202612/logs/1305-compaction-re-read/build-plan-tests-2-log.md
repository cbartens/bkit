Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 19: `status route` Step 2 command from .bkit/core/workflows/bkit-build.md:586
SOURCE — TASK 19: `workflows start --lock-held` Step 2 command from .bkit/core/workflows/bkit-build.md:577
SOURCE — TASK 19: **Open decision** steps and `openDecision` from .bkit/core/workflows/bkit-build.md:59
SOURCE — TASK 19: `## Pending takeovers` heading from .bkit/core/workflows/bkit-build.md:747
WROTE — TASK 19: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a compacted build chat gets publish back without Steps 1-2`
WROTE — TASK 19: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a compacted build chat reaches the open decision without Steps 1-2`
SOURCE — TASK 20: `**Held close**` choice line from .bkit/core/workflows/bkit-build.md:1391
SOURCE — TASK 20: `workflows summary` command from .bkit/core/workflows/bkit-build.md:1349
WROTE — TASK 20: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build.md: Step 15 resolves a publish value the chat no longer holds before any push`
WROTE — TASK 20: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build.md: a Decision Pause with no held publish value never pushes the record`

## Directed fix

SOURCE — Directed fix: `active`, `verificationRecovery` and `questions` of `status resume` from .bkit/core/engine/commands/workflow/status.ts:1094-1267
SOURCE — Directed fix: `runtime` value `LOCAL` from .bkit/core/engine/commands/workflow/runtime.ts:67
SOURCE — Directed fix: exit 6 of `workflows start` (lock not held) from .bkit/core/engine/commands/workflow/workflows.ts:234
WROTE — Directed fix: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a compacted build chat asks status resume before workflows start and never reopens a closed run`
WROTE — Directed fix: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a compacted build chat holds an unknown publish value back on a local run only`
PASSES — Directed fix: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the compaction section keeps its guard lines`: the present § After a compaction and its three pointer lines already hold every pinned line

Results: lint exit 0. One test file run: 2 failed, 464 passed (466). The first two new tests fail because the section has no `status resume` and no `runtime assert` command.
The third test passes now. By reasoning (no deletion was tried): removing the section or moving it breaks `compacted`; removing the "Run only if" line breaks its match; removing the `status route` command, "Hold `publish` as `PUBLISH`" or "still not held" breaks that position check; removing a pointer line from Decision Pause step 7, Step 15 or Step 16 breaks `publishPointer`; removing "sub-steps 1-2" from a pointer line breaks its match.
