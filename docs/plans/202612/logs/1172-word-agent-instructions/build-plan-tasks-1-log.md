Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 1: Word Edit tools rule and blocked-call line — rules.md, 31 prompts, audit-generate, instructions.md, testing.md row; agent-wording/instructions tests pass. Text-ceiling not lowered: it counts only staged text and I may not run git add (scripts/gate/bkit-text-ceiling.json needs: git add prompts+workflows, then pnpm bkit:text:ceiling lower; prompts total is 79487)
DONE — TASK 2: Subagent work rule and id renamed — rules.md:164, instructions.md heading/tags/local lines; git grep no-fake-subagents shows only the test
DONE — TASK 3: Recovery limit reworded — rules.md:69, recovery-precedence, workflow-failure-boundary, six workflows, five render snapshots regenerated
DONE — TASK 4: Doc lines reworded and installed copies refreshed — authoring.md, jsonl.md, workflows.md sources; bkit upgrade run (.agents/rules.md, .bkit/authoring.md refreshed)
BLOCKED — TASK 1: bkit:text:ceiling lower — the tool counts only staged text and git add is forbidden to me; caller must git add the edited prompts and workflows, then run pnpm bkit:text:ceiling lower (ceiling 79615 -> 79487)
