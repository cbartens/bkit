Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 7: build Failure Path exit 6 re-runs workflows fail without --next-step — new clause workflow-failure-next-step-refused carried by bkit-build and bkit-ship (.bkit/core/workflows/bkit-build.md, .bkit/instructions.md)
DONE — TASK 8: close --next writes carry {LABEL_FLAGS} from a fresh issues fetch in design, plan, build (held and PR) and debug (.bkit/core/workflows/bkit-{design,plan,build,debug}.md)
DONE — TASK 9: failure before the lock keeps the waiting next:*; --failed=on keeps next:*; update-tracker keeps next:*; failure-label wording synced (.bkit/core/engine/commands/workflow/{issues,workflows}.ts, .bkit/core/prompts/bkit-utility-update-tracker.md, .bkit/core/.agents/rules.md, .bkit/core/.bkit/workflows.md)
DONE — TASK 10: failed label read prints labels null plus add/remove (workflows fail also prints remove); workflow-labels-transition clause now reads once via MCP, else Step 1 snapshot, plus delta; trackers.md cells updated (.bkit/core/engine/commands/workflow/{issues,workflows}.ts, .bkit/instructions.md, .bkit/core/.bkit/trackers.md)
NOTE: stale existing tests updated to the owner's decisions in issues.test.ts (3) and workflows.test.ts (1); no planned test edited.
NOTE: to fit the word and 20000-char header ceilings, the delta clause moved to one "Labels fallback" bullet per workflow, the workflow-labels clause lost "Close queues ... beside phase", "Keep bkit:auto (cloud opt-in)" and "in fenced routing blocks below", and the build Limits sentence "bkit counters max --point= reads a limit alone" was cut.
NOTE: scripts/gate/bkit-text-ceiling.json workflows ceiling lowered 56696 -> 56675 by hand (git add is not allowed here); caller may re-run pnpm bkit:text:ceiling lower after staging.
